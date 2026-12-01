const pdfViewers = document.querySelectorAll("[data-pdf-viewer]");
const pdfJsVersion = "4.10.38";
const pdfJsBase = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfJsVersion}/build`;

if (pdfViewers.length > 0) {
  import(`${pdfJsBase}/pdf.min.mjs`)
    .then((pdfjsLib) => {
      pdfjsLib.GlobalWorkerOptions.workerSrc = `${pdfJsBase}/pdf.worker.min.mjs`;

      for (const viewer of pdfViewers) {
        initializeViewer(viewer, pdfjsLib);
      }
    })
    .catch((error) => {
      console.error("Unable to load PDF.js.", error);
      for (const viewer of pdfViewers) {
        showError(viewer);
      }
    });
}

function initializeViewer(viewer, pdfjsLib) {
  const pdfSrc = viewer.dataset.pdfSrc;
  const canvas = viewer.querySelector("canvas");
  const previousButton = viewer.querySelector(".article-pdf-nav--previous");
  const nextButton = viewer.querySelector(".article-pdf-nav--next");
  const status = viewer.querySelector(".article-pdf-status");

  if (!pdfSrc || !canvas || !previousButton || !nextButton || !status) {
    console.error("PDF viewer is missing required markup.", viewer);
    showError(viewer);
    return;
  }

  const context = canvas.getContext("2d");
  if (!context) {
    console.error("Unable to create a canvas context for the PDF viewer.", viewer);
    showError(viewer);
    return;
  }

  let document;
  let currentPage = 1;
  let isRendering = false;

  const renderPage = async (pageNumber) => {
    if (isRendering) {
      return;
    }

    isRendering = true;
    previousButton.disabled = true;
    nextButton.disabled = true;

    try {
      const page = await document.getPage(pageNumber);
      const originalViewport = page.getViewport({ scale: 1 });
      const pageFrame = viewer.querySelector(".article-pdf-page");
      const scale = Math.min(
        pageFrame.clientWidth / originalViewport.width,
        pageFrame.clientHeight / originalViewport.height,
      );
      const viewport = page.getViewport({ scale });
      const outputScale = window.devicePixelRatio || 1;

      canvas.width = Math.floor(viewport.width * outputScale);
      canvas.height = Math.floor(viewport.height * outputScale);
      canvas.style.width = `${viewport.width}px`;
      canvas.style.height = `${viewport.height}px`;

      await page.render({
        canvasContext: context,
        viewport,
        transform: [outputScale, 0, 0, outputScale, 0, 0],
      }).promise;

      currentPage = pageNumber;
      canvas.setAttribute("aria-label", `Page ${currentPage} of ${document.numPages}`);
      status.textContent = `Page ${currentPage} of ${document.numPages}`;
    } finally {
      isRendering = false;
      previousButton.disabled = currentPage <= 1;
      nextButton.disabled = currentPage >= document.numPages;
    }
  };

  previousButton.addEventListener("click", () => {
    renderPage(currentPage - 1).catch((error) => {
      console.error(`Unable to render PDF page ${currentPage - 1}.`, error);
      showError(viewer);
    });
  });

  nextButton.addEventListener("click", () => {
    renderPage(currentPage + 1).catch((error) => {
      console.error(`Unable to render PDF page ${currentPage + 1}.`, error);
      showError(viewer);
    });
  });

  pdfjsLib
    .getDocument(pdfSrc)
    .promise.then((loadedDocument) => {
      document = loadedDocument;
      return document.getPage(1);
    })
    .then((firstPage) => {
      const firstPageViewport = firstPage.getViewport({ scale: 1 });
      viewer.style.setProperty(
        "--pdf-aspect-ratio",
        `${firstPageViewport.width} / ${firstPageViewport.height}`,
      );
      return renderPage(currentPage);
    })
    .catch((error) => {
      console.error(`Unable to load PDF: ${pdfSrc}`, error);
      showError(viewer);
    });
}

function showError(viewer) {
  const status = viewer.querySelector(".article-pdf-status");
  if (status) {
    status.textContent = "The story PDF could not be loaded.";
  }
}
