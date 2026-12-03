/*
  Renders the homepage from window.siteContent (js/content.js) into the empty
  containers in index.html, then wires up the theme toggle, the carousels and the
  scroll-aware navigation.
*/
(function () {
  "use strict";

  var content = window.siteContent;
  var icons = window.siteIcons;
  var SVG_NS = "http://www.w3.org/2000/svg";
  var DRAG_THRESHOLD = 5; // px before a press on the blog carousel becomes a drag
  var SWIPE_DISTANCE = 60; // px a mouse drag must travel to move to another card
  var blogCarouselGoTo;

  /* ---------- Helpers ---------- */

  function byId(id) {
    return document.getElementById(id);
  }

  function setText(id, text) {
    byId(id).textContent = text;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function link(item, className) {
    var anchor = el("a", className, item.label);
    anchor.href = item.href;
    if (item.external) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
    return anchor;
  }

  function svgIcon(markup, className) {
    var svg = document.createElementNS(SVG_NS, "svg");
    if (className) svg.setAttribute("class", className);
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = markup.join("");
    return svg;
  }

  function appendTags(parent, tags) {
    tags.forEach(function (tag) {
      parent.appendChild(el("span", "tag", tag));
    });
  }

  function appendList(list, items, hrefFor) {
    items.forEach(function (item) {
      var li = el("li");
      li.appendChild(link({ label: item.title, href: hrefFor(item) }));
      list.appendChild(li);
    });
  }

  function postHref(item) {
    return item.link && item.link.href
      ? item.link.href
      : "blog-post.html?slug=" + encodeURIComponent(item.slug);
  }

  /* ---------- Home ---------- */

  function renderFacts() {
    var facts = byId("home-facts");
    content.home.facts.forEach(function (fact) {
      var dt = el("dt");
      dt.appendChild(
        svgIcon(
          icons.fact[fact[0].toLowerCase()] || icons.fact.location,
          "fact-icon",
        ),
      );
      dt.appendChild(el("span", "fact-label", fact[0]));
      facts.appendChild(dt);
      facts.appendChild(el("dd", null, fact[1]));
    });
  }

  function renderFeatured() {
    var featured = content.home.featured;
    var items = featured.items;
    var box = byId("featured-card").parentNode;
    var reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    var index = 0;
    var timer = null;
    var paused = false;

    // All slides are rendered up front and stacked, so the box keeps a steady
    // height and the controls never jump as slides change.
    var slides = items.map(function (item) {
      var slide = el("div", "featured-slide");
      slide.appendChild(el("span", "featured-tag", item.tag || "featured"));
      slide.appendChild(el("h3", null, item.title));
      slide.appendChild(el("p", null, item.description));
      slide.appendChild(link(item.link));
      byId("featured-card").appendChild(slide);
      return slide;
    });

    function show() {
      slides.forEach(function (slide, i) {
        slide.classList.toggle("is-active", i === index);
      });
      setText("featured-count", index + 1 + " / " + items.length);
    }

    function step(direction) {
      index = (index + direction + items.length) % items.length;
      show();
    }

    // Auto-advance, except under reduced motion or while the visitor is
    // hovering over or focused inside the box.
    function restartTimer() {
      clearInterval(timer);
      if (paused || reducedMotion.matches) return;
      timer = setInterval(function () {
        step(1);
      }, 7500);
    }

    function setPaused(value) {
      paused = value;
      restartTimer();
    }

    setText("featured-heading", featured.heading);
    show();

    if (items.length <= 1) {
      byId("featured-controls").hidden = true;
      return;
    }

    [
      ["featured-prev", -1],
      ["featured-next", 1],
    ].forEach(function (button) {
      byId(button[0]).addEventListener("click", function () {
        step(button[1]);
        restartTimer();
      });
    });
    box.addEventListener("mouseenter", function () {
      setPaused(true);
    });
    box.addEventListener("mouseleave", function () {
      setPaused(box.contains(document.activeElement));
    });
    box.addEventListener("focusin", function () {
      setPaused(true);
    });
    box.addEventListener("focusout", function (event) {
      if (!box.contains(event.relatedTarget)) setPaused(box.matches(":hover"));
    });
    restartTimer();
  }

  function renderSkillsPreview() {
    var preview = content.home.skillsPreview;
    var grid = byId("skills-preview-grid");

    setText("skills-preview-heading", preview.heading);
    preview.items.forEach(function (skill) {
      var card = el("article", "skill-card");
      var iconWrap = el("div", "skill-icon");
      iconWrap.appendChild(
        svgIcon(icons.skill[skill.icon] || icons.skill.behaviour),
      );
      card.appendChild(iconWrap);
      card.appendChild(el("h3", null, skill.label));
      if (skill.short) card.appendChild(el("p", null, skill.short));
      grid.appendChild(card);
    });

    var more = byId("skills-preview-link");
    more.textContent = preview.link.label;
    more.href = preview.link.href;
  }

  function renderHome() {
    var home = content.home;
    setText("home-title", home.title);
    setText("home-lede", home.lede);
    setText("home-cta", home.cta);

    var resume = byId("home-resume");
    resume.textContent = home.resume.label;
    resume.href = home.resume.href;
    if (home.resume.download === false) resume.removeAttribute("download");

    renderFacts();
    renderFeatured();
    renderSkillsPreview();
  }

  /* ---------- Case studies ---------- */

  function renderCaseStudies() {
    var studies = content.caseStudies;
    setText("case-studies-title", studies.title);
    setText("case-studies-intro", studies.intro);

    var list = byId("case-studies-list");
    studies.items.forEach(function (study) {
      var details = el("details", "case-study");
      details.id = study.slug;

      var summary = el("summary");
      summary.appendChild(el("span", "case-title", study.title));
      var meta = el("span", "case-meta", study.meta);
      meta.appendChild(el("span", "case-toggle"));
      summary.appendChild(meta);
      details.appendChild(summary);

      var body = el("div", "case-body");
      study.paragraphs.forEach(function (paragraph) {
        body.appendChild(el("p", null, paragraph));
      });
      var tags = el("div");
      appendTags(tags, study.tags);
      body.appendChild(tags);

      var target = study.detail || study.pdf;
      if (target) {
        body.appendChild(
          link(
            {
              label: target.label,
              href: target.href,
              external: target === study.pdf,
            },
            "case-pdf-link",
          ),
        );
      }
      details.appendChild(body);
      list.appendChild(details);
    });

    setText("research-heading", studies.archiveHeading);
    appendList(byId("research-strip-list"), studies.archive, function (item) {
      return item.detail.href;
    });
  }

  /* ---------- Blog ---------- */

  function renderBlogArchive(blog) {
    // The first four posts live in the carousel; the rest are listed here.
    var archiveItems = blog.items.slice(4);
    if (!archiveItems.length) {
      byId("blog-archive-list").parentNode.hidden = true;
      return;
    }
    setText("blog-archive-heading", blog.archiveHeading);
    appendList(byId("blog-archive-list"), archiveItems, postHref);
  }

  function setupBlogCarousel(items) {
    var viewport = byId("blog-carousel-viewport");
    var track = byId("blog-list");
    var prev = byId("blog-prev");
    var next = byId("blog-next");

    items.forEach(function (item) {
      var card = el("article", "blog-card");
      var image = el("img", "blog-card-image");
      image.src = item.image || "assets/images/dress-good.png";
      image.alt = item.title;
      image.loading = "lazy";
      image.decoding = "async";

      var heading = el("h2");
      heading.appendChild(link({ label: item.title, href: postHref(item) }));
      var text = el("div", "blog-card-content");
      text.appendChild(heading);

      card.appendChild(image);
      card.appendChild(text);
      track.appendChild(card);
    });

    var nav = prev.parentNode;
    var reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    var target = null; // card index an arrow/keyboard/drag scroll is heading to
    var idleTimer = null;
    var drag = null; // { startX, lastX, startScroll, moved } while the mouse is down
    var suppressClick = false;

    function cardShift() {
      var gap = parseFloat(getComputedStyle(track).gap) || 16;
      return track.firstElementChild.getBoundingClientRect().width + gap;
    }

    function maxScroll() {
      return viewport.scrollWidth - viewport.clientWidth;
    }

    function lastIndex() {
      return Math.ceil(maxScroll() / cardShift() - 0.01);
    }

    function positionOf(index) {
      return Math.min(index * cardShift(), maxScroll());
    }

    function currentIndex() {
      return target !== null
        ? target
        : Math.round(viewport.scrollLeft / cardShift());
    }

    function updateArrows() {
      var max = maxScroll();
      var pos = target !== null ? positionOf(target) : viewport.scrollLeft;
      nav.hidden = max < 1;
      prev.disabled = pos < 1;
      next.disabled = pos > max - 1;
    }

    // Runs once scrolling has been idle briefly: forget the target and let
    // CSS scroll snapping take over again.
    function settle() {
      target = null;
      viewport.classList.remove("is-settling");
      updateArrows();
    }

    function scheduleSettle() {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(settle, 150);
    }

    // Targets accumulate, so repeated clicks during an animation are never lost.
    function goTo(index) {
      target = Math.max(0, Math.min(index, lastIndex()));
      viewport.scrollTo({
        left: positionOf(target),
        behavior: reducedMotion.matches ? "auto" : "smooth",
      });
      updateArrows();
      scheduleSettle();
    }

    prev.addEventListener("click", function () {
      goTo(currentIndex() - 1);
    });
    next.addEventListener("click", function () {
      goTo(currentIndex() + 1);
    });

    viewport.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      goTo(currentIndex() + (event.key === "ArrowRight" ? 1 : -1));
    });

    viewport.addEventListener(
      "scroll",
      function () {
        updateArrows();
        if (!drag) scheduleSettle();
      },
      { passive: true },
    );
    window.addEventListener("resize", updateArrows);
    updateArrows();

    // Touch and trackpads scroll natively; this adds click-and-drag for the mouse.
    // Dragging only starts after a few pixels so a plain click still opens the post.
    viewport.addEventListener("pointerdown", function (event) {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag = {
        startX: event.clientX,
        lastX: event.clientX,
        startScroll: viewport.scrollLeft,
        moved: false,
      };
    });

    viewport.addEventListener("pointermove", function (event) {
      if (!drag) return;
      // The button was released outside the page: treat it as the end of the drag.
      if (!(event.buttons & 1)) return endDrag(event);
      drag.lastX = event.clientX;
      var delta = drag.lastX - drag.startX;
      if (!drag.moved) {
        if (Math.abs(delta) < DRAG_THRESHOLD) return;
        drag.moved = true;
        target = null;
        clearTimeout(idleTimer);
        viewport.classList.add("dragging", "is-settling");
        viewport.setPointerCapture(event.pointerId);
      }
      viewport.scrollLeft = drag.startScroll - delta;
    });

    function endDrag(event) {
      if (!drag) return;
      var ended = drag;
      drag = null;
      if (!ended.moved) return;

      viewport.classList.remove("dragging");
      try {
        viewport.releasePointerCapture(event.pointerId);
      } catch (error) {}

      // Swallow the click that follows a drag so it doesn't open a post.
      suppressClick = true;
      setTimeout(function () {
        suppressClick = false;
      });

      // Settle on the nearest card, moving at least one card after a real swipe.
      var delta = ended.lastX - ended.startX;
      var from = Math.round(ended.startScroll / cardShift());
      var to = Math.round(viewport.scrollLeft / cardShift());
      if (to === from && Math.abs(delta) > SWIPE_DISTANCE) {
        to += delta < 0 ? 1 : -1;
      }
      goTo(to);
    }

    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);
    viewport.addEventListener(
      "click",
      function (event) {
        if (!suppressClick) return;
        event.preventDefault();
        event.stopPropagation();
      },
      true,
    );
    // Stop the browser's native link/image dragging from hijacking the gesture.
    viewport.addEventListener("dragstart", function (event) {
      event.preventDefault();
    });
    
      return goTo
  }

  function renderBlog() {
    var blog = content.blog;
    setText("blog-title", blog.title);
    setText("blog-intro", blog.intro);
    blogCarouselGoTo = setupBlogCarousel(blog.items.slice(0, 4));
    renderBlogArchive(blog);
  }

  /* ---------- Creative space ---------- */

  function renderCreativeWork() {
    var section = content.creativeWork;
    setText("creative-space-title", section.title);
    setText("creative-space-intro", section.intro);

    var list = byId("creative-space-list");
    section.items.forEach(function (item) {
      var card = link(item.link, "feature-item");
      card.textContent = "";
      card.setAttribute("aria-label", item.title + " — " + item.meta);
      if (item.media) {
        var media = el("span", "feature-media feature-media--" + item.media.type);
        media.setAttribute("aria-hidden", "true");
        if (item.media.aspectRatio) {
          media.style.aspectRatio = item.media.aspectRatio;
        }
        if (item.media.type === "image" && item.media.src) {
          var image = el("img");
          image.src = item.media.src;
          image.alt = "";
          media.appendChild(image);
        } else {
          if (item.media.type === "video") {
            media.appendChild(el("span", "feature-play"));
          }
        }
        card.appendChild(media);
      }
      card.appendChild(el("h2", null, item.title));
      if (item.meta) card.appendChild(el("p", "feature-meta", item.meta));
      list.appendChild(card);
    });
  }

  /* ---------- About ---------- */

  function renderAbout() {
    var about = content.about;
    setText("about-title", about.title);
    setText("about-bio", about.bio);

    setText("about-foundation-heading", about.foundation.heading);
    var credentials = byId("about-credentials");
    about.foundation.credentials.forEach(function (credential) {
      var item = el("div", "credential");
      var icon = el("span", "credential-icon");
      icon.appendChild(svgIcon(icons.fact[credential.icon]));
      item.appendChild(icon);

      var content = el("div", "credential-content");
      content.appendChild(
        el("span", "credential-label", credential.label),
      );
      content.appendChild(el("strong", null, credential.value));
      content.appendChild(el("span", "credential-detail", credential.detail));
      if (credential.distinctions) {
        var distinctions = el("div", "credential-distinctions");
        appendTags(distinctions, credential.distinctions);
        content.appendChild(distinctions);
      }
      item.appendChild(content);
      credentials.appendChild(item);
    });

    var experience = about.experience;
    var experienceSection = byId("about-experience");
    experienceSection.appendChild(el("h2", null, experience.heading));
    experienceSection.appendChild(
      el("p", "about-section-intro", experience.intro),
    );
    var timeline = el("div", "about-timeline");
    experience.chapters.forEach(function (chapter) {
      var article = el("article", "journey-item");
      article.appendChild(el("span", "journey-number", chapter.number));
      var body = el("div", "journey-body");
      body.appendChild(el("p", "journey-label", chapter.label));
      body.appendChild(el("h3", null, chapter.title));
      body.appendChild(el("p", "journey-role", chapter.role));
      var description = Array.isArray(chapter.description)
        ? chapter.description
        : [chapter.description];
      description.forEach(function (paragraph) {
        body.appendChild(el("p", "journey-description", paragraph));
      });
      if (chapter.readMore && chapter.readMore.length) {
        var readMore = el("p", "journey-description journey-read-more");
        var emphasis = el("em");
        emphasis.appendChild(document.createTextNode("Read more from this research: "));
        chapter.readMore.forEach(function (item, index) {
          if (index) emphasis.appendChild(document.createTextNode(" · "));
          var anchor = el("a", null, item.label + " →");
          anchor.href = item.href;
          emphasis.appendChild(anchor);
        });
        readMore.appendChild(emphasis);
        body.appendChild(readMore);
      }
      var themes = el("div", "journey-themes");
      appendTags(themes, chapter.themes);
      body.appendChild(themes);
      article.appendChild(body);
      timeline.appendChild(article);
    });
    experienceSection.appendChild(timeline);

    var skills = about.skills;
    setText("about-skills-heading", skills.heading);
    var grid = byId("skills-full-grid");
    skills.categories.forEach(function (category, index) {
      var column = el("article", "capability");
      var header = el("div", "capability-header");
      var icon = el("span", "capability-icon");
      icon.setAttribute("aria-hidden", "true");
      icon.appendChild(svgIcon(icons.skill[category.icon]));
      header.appendChild(icon);
      header.appendChild(
        el("span", "capability-number", "0" + (index + 1)),
      );
      column.appendChild(header);
      column.appendChild(el("h3", null, category.name));
      var tags = el("div", "capability-tags");
      appendTags(tags, category.tags);
      column.appendChild(tags);
      grid.appendChild(column);
    });

    setText("about-curiosity-heading", about.curiosity.heading);
    var curiosityGrid = byId("about-curiosity-grid");
    about.curiosity.topics.forEach(function (topic) {
      var card = el("article", "curiosity-card");
      var button = el("button", "curiosity-topic");
      button.type = "button";
      button.setAttribute("aria-label", topic.name);
      var name = el("span", "curiosity-topic-name", topic.name);
      var question = el("span", "curiosity-topic-question", topic.question);
      var indicator = el("span", "curiosity-indicator", "+");
      indicator.setAttribute("aria-hidden", "true");
      question.setAttribute("aria-hidden", "true");
      button.appendChild(name);
      button.appendChild(question);
      button.appendChild(indicator);

      var pinned = false;
      function setExpanded(expanded) {
        card.classList.toggle("is-open", expanded);
        button.setAttribute(
          "aria-label",
          expanded ? topic.question : topic.name,
        );
        name.setAttribute("aria-hidden", String(expanded));
        question.setAttribute("aria-hidden", String(!expanded));
        indicator.textContent = expanded ? "\u2212" : "+";
      }

      button.addEventListener("pointerenter", function (event) {
        if (event.pointerType !== "touch") setExpanded(true);
      });
      button.addEventListener("pointerleave", function (event) {
        if (
          event.pointerType !== "touch" &&
          !pinned &&
          !button.matches(":focus-visible")
        ) {
          setExpanded(false);
        }
      });
      button.addEventListener("focus", function () {
        if (button.matches(":focus-visible")) setExpanded(true);
      });
      button.addEventListener("blur", function () {
        if (!pinned && !button.matches(":hover")) setExpanded(false);
      });
      button.addEventListener("click", function () {
        pinned = !pinned;
        setExpanded(
          pinned ||
            (matchMedia("(hover: hover)").matches &&
              button.matches(":hover")) ||
            button.matches(":focus-visible"),
        );
      });

      card.appendChild(button);
      curiosityGrid.appendChild(card);
    });
  }

  /* ---------- Contact and footer ---------- */

  function renderContact() {
    var contact = content.contact;
    setText("contact-title", contact.title);
    setText("contact-lede", contact.lede);

    var list = byId("contact-list");
    contact.links.forEach(function (item) {
      var li = el("li");
      li.appendChild(svgIcon(icons.contact[item.type], "icon"));
      var anchor = link(item);
      anchor.appendChild(el("span", "contact-sub", item.sublabel));
      li.appendChild(anchor);
      list.appendChild(li);
    });
  }

  function renderFooter() {
    var footer = content.footer;
    setText("footer-name", footer.name + " - " + footer.location);
    setText("footer-updated", footer.updated);
  }

  /* ---------- Behaviour ---------- */

  function setupThemeToggle() {
    var root = document.documentElement;
    var toggle = byId("theme-toggle");

    function applyTheme(theme) {
      var label =
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      root.setAttribute("data-theme", theme);
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);
      try {
        localStorage.setItem("simran-theme", theme);
      } catch (error) {}
    }

    var saved = null;
    try {
      saved = localStorage.getItem("simran-theme");
    } catch (error) {}
    if (!saved) {
      saved = matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    applyTheme(saved === "dark" ? "dark" : "light");

    toggle.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  function setupNavigation() {
    var navLinks = document.querySelectorAll("nav a[data-nav]");

    function setCurrent(page) {
      navLinks.forEach(function (anchor) {
        if (anchor.dataset.page === page) {
          anchor.setAttribute("aria-current", "page");
        } else {
          anchor.removeAttribute("aria-current");
        }
      });
    }

    // Highlight the nav link for the section crossing the middle of the viewport.
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setCurrent(entry.target.dataset.page);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    document
      .querySelectorAll("main > section[data-page]")
      .forEach(function (section) {
        observer.observe(section);
      });

    // "#case-studies:<slug>" opens and scrolls to that case study. If the slug
    // doesn't exist, fall back to the section itself rather than doing nothing.
    function openDeepLink() {
      var parts = location.hash.slice(1).split(":");
      if (parts.length < 2) return;
      if (parts[0] === "blog" && blogCarouselGoTo) {
  var blogItems = content.blog.items.slice(0, 4);
  var blogIndex = blogItems.findIndex(function (item) {
    return item.slug === parts[1];
  });
  if (blogIndex !== -1) blogCarouselGoTo(blogIndex);
}
      var details = byId(parts[1]);
      var target =
        details && details.tagName === "DETAILS" ? details : byId(parts[0]);
      if (!target) return;
      if (target === details) details.open = true;
      requestAnimationFrame(function () {
        target.scrollIntoView({ block: "start" });
      });
    }

    window.addEventListener("hashchange", openDeepLink);
    // Clicking a deep link that is already in the URL doesn't fire hashchange.
    document.addEventListener("click", function (event) {
      var anchor = event.target.closest('a[href^="#"]');
      if (
        anchor &&
        anchor.hash === location.hash &&
        anchor.hash.includes(":")
      ) {
        event.preventDefault();
        openDeepLink();
      }
    });
    openDeepLink();
    setCurrent(location.hash.slice(1).split(":")[0] || "home");
  }

  /* ---------- Motion ---------- */

  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero value curve (prospect theory): draws itself in on load, and a probe
  // follows the pointer along it, translating the position into a loss/gain.
  function setupHeroCurve() {
    var figure = byId("hero-figure");
    var svg = figure.querySelector("svg");
    var curve = byId("value-curve");
    var dot = byId("probe-dot");
    var guideX = byId("probe-guide-x");
    var guideY = byId("probe-guide-y");
    var readout = byId("curve-readout");
    var ORIGIN_X = 240; // reference point in SVG units
    var ORIGIN_Y = 190;
    var VIEWBOX_WIDTH = 480;
    var REST_X = 140; // resting example: a $50 loss
    var DOLLARS_PER_UNIT = 100 / 200; // the curve spans -$100 … +$100
    var LOSS_AVERSION = 2.25; // Tversky & Kahneman (1992)

    var length = curve.getTotalLength();
    if (!reduceMotion) {
      // Draw the line in by animating its dash offset from full length to 0.
      // Plain numbers and a transition: works in every browser, Safari included.
      curve.style.strokeDasharray = length;
      curve.style.strokeDashoffset = length;
      curve.getBoundingClientRect(); // commit the start state before animating
      curve.style.transition =
        "stroke-dashoffset 1.6s cubic-bezier(0.65, 0, 0.35, 1)";
      curve.style.strokeDashoffset = 0;
      figure.classList.add("is-animated");
    }

    // The curve only ever moves rightwards, so sample it once and look points up by x.
    var samples = [];
    for (var i = 0; i <= 240; i++) {
      samples.push(curve.getPointAtLength((length * i) / 240));
    }
    function pointAt(x) {
      var best = samples[0];
      samples.forEach(function (point) {
        if (Math.abs(point.x - x) < Math.abs(best.x - x)) best = point;
      });
      return best;
    }

    function dollars(amount) {
      return "<strong>$" + amount + "</strong>";
    }

    function describe(x) {
      var amount =
        Math.round((Math.abs(x - ORIGIN_X) * DOLLARS_PER_UNIT) / 5) * 5;
      if (amount === 0) return "The reference point: no gain, no loss.";
      if (x < ORIGIN_X) {
        var equivalent = Math.round((amount * LOSS_AVERSION) / 5) * 5;
        return (
          "Losing " +
          dollars(amount) +
          " feels about as bad as gaining " +
          dollars(equivalent) +
          " feels good."
        );
      }
      return (
        "Gaining " +
        dollars(amount) +
        " feels good, but losing " +
        dollars(amount) +
        " would hurt about " +
        LOSS_AVERSION +
        "× as much."
      );
    }

    // Put the dot (and its guides to both axes) on the curve at a given x.
    function showAt(x) {
      var point = pointAt(Math.max(40, Math.min(440, x)));
      dot.setAttribute("cx", point.x);
      dot.setAttribute("cy", point.y);
      guideX.setAttribute("x1", point.x);
      guideX.setAttribute("y1", ORIGIN_Y);
      guideX.setAttribute("x2", point.x);
      guideX.setAttribute("y2", point.y);
      guideY.setAttribute("x1", ORIGIN_X);
      guideY.setAttribute("y1", point.y);
      guideY.setAttribute("x2", point.x);
      guideY.setAttribute("y2", point.y);
      figure.classList.add("is-probing");
      readout.innerHTML = describe(point.x);
    }

    // Map the pointer to SVG units from the element's on-screen box. (Avoids
    // getScreenCTM(), which is unreliable for inline SVG in some browsers.)
    function onPointer(event) {
      var box = svg.getBoundingClientRect();
      if (!box.width) return;
      showAt(((event.clientX - box.left) / box.width) * VIEWBOX_WIDTH);
    }

    function rest() {
      showAt(REST_X);
    }

    var hint = el(
      "p",
      "curve-hint",
      matchMedia("(hover: hover)").matches
        ? "Hover along the curve to compare a loss with an equal gain"
        : "Drag along the curve to compare a loss with an equal gain",
    );
    readout.parentNode.insertBefore(hint, readout.nextSibling);

    svg.addEventListener("pointerdown", onPointer);
    svg.addEventListener("pointermove", onPointer);
    svg.addEventListener("pointerleave", function (event) {
      // On touch, keep the last reading visible after the finger lifts.
      if (event.pointerType === "mouse") rest();
    });

    // Once the curve has drawn in, park the dot on an example so the
    // interaction is visible before anyone hovers.
    setTimeout(
      function () {
        if (!figure.matches(":hover")) rest();
      },
      reduceMotion ? 0 : 2200,
    );
  }

  // Sections and cards ease in as they scroll into view. Skipped entirely
  // under reduced motion, so content is never hidden.
  function setupReveal() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    var groups = [
      ".featured",
      ".skills-preview h2",
      ".skill-card",
      "section[data-page]:not(#home) > h1",
      "section[data-page]:not(#home) > .section-intro",
      "details.case-study",
      ".research-strip",
      ".lab-card",
      ".blog-carousel",
      ".feature-item",
      ".about-intro",
      ".credential",
      ".journey-item",
      ".capability",
      ".curiosity-card",
      ".contact-lede",
      ".contact-list li",
    ];

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var node = entry.target;
          observer.unobserve(node);
          node.classList.add("is-visible");
          // Once revealed, hand transforms back to the element's own hover styles.
          var delay = parseFloat(node.style.getPropertyValue("--reveal-delay"));
          setTimeout(
            function () {
              node.classList.remove("reveal", "is-visible");
              node.style.removeProperty("--reveal-delay");
            },
            delay * 1000 + 800,
          );
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    groups.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (node) {
        // Anything already on screen when the page loads stays put.
        if (node.getBoundingClientRect().top < window.innerHeight) return;
        // Stagger siblings of the same kind (e.g. a row of cards).
        var index = Array.prototype.indexOf.call(
          node.parentNode.querySelectorAll(":scope > " + node.tagName),
          node,
        );
        node.style.setProperty(
          "--reveal-delay",
          Math.min(index, 5) * 0.07 + "s",
        );
        node.classList.add("reveal");
        observer.observe(node);
      });
    });
  }

  // Figures like "220+" and "40%" count up the first time they scroll into view.
  function setupCountUp() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    var pattern = /(\d+)([+%])/g;
    var walker = document.createTreeWalker(
      document.querySelector("main"),
      NodeFilter.SHOW_TEXT,
    );
    var textNodes = [];
    while (walker.nextNode()) {
      if (pattern.test(walker.currentNode.nodeValue)) {
        textNodes.push(walker.currentNode);
      }
      pattern.lastIndex = 0;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        var node = entry.target;
        var target = Number(node.dataset.value);
        var suffix = node.dataset.suffix;
        var start = performance.now();
        (function tick(now) {
          var progress = Math.min((now - start) / 1200, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          node.textContent = Math.round(target * eased) + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        })(start);
      });
    });

    textNodes.forEach(function (textNode) {
      var fragment = document.createDocumentFragment();
      var text = textNode.nodeValue;
      var last = 0;
      text.replace(pattern, function (match, value, suffix, offset) {
        fragment.appendChild(document.createTextNode(text.slice(last, offset)));
        // The real figure stays in place until the animation starts.
        var span = el("span", "count-up", match);
        span.dataset.value = value;
        span.dataset.suffix = suffix;
        fragment.appendChild(span);
        observer.observe(span);
        last = offset + match.length;
      });
      fragment.appendChild(document.createTextNode(text.slice(last)));
      textNode.parentNode.replaceChild(fragment, textNode);
    });
  }

  // Small screens: the nav collapses into a drop-down menu behind a toggle button.
  function setupMobileMenu() {
    var header = document.querySelector(".topbar");
    var toggle = byId("nav-toggle");
    var nav = byId("primary-nav");

    function setOpen(open) {
      header.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    toggle.addEventListener("click", function () {
      setOpen(!header.classList.contains("nav-open"));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("click", function (event) {
      if (!header.contains(event.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.classList.contains("nav-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    var desktop = matchMedia("(min-width: 761px)");
    var close = function () {
      setOpen(false);
    };
    // Safari before 14 only supports the older addListener API.
    if (desktop.addEventListener) desktop.addEventListener("change", close);
    else desktop.addListener(close);
  }

  // Each part runs independently, so a problem in one (e.g. an unsupported
  // browser feature) can't stop the rest of the page from working.
  [
    renderHome,
    renderCaseStudies,
    renderBlog,
    renderCreativeWork,
    renderAbout,
    renderContact,
    renderFooter,
    setupThemeToggle,
    setupNavigation,
    setupMobileMenu,
    setupHeroCurve,
    setupCountUp,
    setupReveal,
  ].forEach(function (step) {
    try {
      step();
    } catch (error) {
      console.error(error);
    }
  });
})();
