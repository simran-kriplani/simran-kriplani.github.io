window.siteContent = {
  home: {
    title: "Hi! I'm Simran.",
    lede: "I work at the intersection of psychology and business, studying consumer and market behaviour and turning those insights into branding, positioning, and strategy.",
    facts: [
      ["Location", "Toronto, Canada"],
      ["Education", "University of Toronto - HBSc Psychology & Biology, 2026"],
      ["Credential", "CFA Level I Candidate"],
    ],
    cta: "Get in touch",
    resume: {
      label: "My resume",
      href: "assets/SimranKriplani_Resume.pdf",
    },
    featured: {
      heading: "Featured work",
      items: [
        {
          tag: "featured",
          title:
            "A Consumer Behaviour Perspective on Canada's Grocery Oligopoly",
          description:
            'What 76.8 million Toronto shelf prices reveal about how a handful of parent companies use banner tiers, shared price points and "was" prices to shape what shoppers pay - and what that means for anyone trying to compete with them.',
          link: {
            href: "#case-studies:grocery-oligopoly",
            label: "See more",
          },
        },
        {
          tag: "featured",
          title:
            "Who's Really In Charge? Competence and Control in the age of AI",
          description:
            "A synthesis of consumer perception, AI role framing, and agency - and why the same product can feel helpful or manipulative depending on how it's positioned.",
          link: {
            href: "#case-studies:brand-anthropomorphism",
            label: "See more",
          },
        },
        {
          tag: "featured",
          title: "We Didn't Build the House We Live In",
          description:
            "How technological systems reflect the human decisions, values, and power structures behind them - and why treating technology as an inevitable force makes those decisions easier to overlook. Drawing from the work of Ursula Franklin and Leo Marx.",
          link: {
            href: "#blog:franklin",
            label: "See more",
          },
        },
      ],
    },
    skillsPreview: {
      heading: "Where the work draws from",
      link: { href: "#about", label: "See the full skill set" },
      items: [
        {
          icon: "behaviour",
          label: "Behavioural strategy",
          short:
            "Turning consumer psychology into sharper strategic decisions.",
        },
        {
          icon: "research",
          label: "Research synthesis",
          short:
            "Combining evidence, data, and interpretation into actionable insight.",
        },
        {
          icon: "strategy",
          label: "Brand strategy",
          short:
            "Framing value, trust, and positioning so brands feel clear and credible.",
        },
        {
          icon: "data",
          label: "Data analysis",
          short:
            "Using numbers to test patterns, explain behaviour, and support decisions.",
        },
        {
          icon: "narrative",
          label: "Storytelling",
          short:
            "Translating complexity into clear narratives that people remember.",
        },
        {
          icon: "ai",
          label: "AI + insight",
          short:
            "Applying modern tools to research workflows without losing analytical rigor.",
        },
      ],
    },
  },

  caseStudies: {
    title: "Case studies",
    intro:
      "Projects that blend behavioural science and consumer strategy - reading market data and research literature for the same thing: what people actually do, and why.",
    archiveHeading: "In the archive",
    items: [
      {
        slug: "grocery-oligopoly",
        title: "A Consumer Behaviour Perspective on Canada's Grocery Oligopoly",
        meta: "Independent research project",
        paragraphs: [
          "Canada's grocery sector is dominated by a few parent companies, each running banners that span discount, conventional and premium tiers. I asked whether they behave like independent stores competing item by item, or like portfolio managers sorting shoppers by what they're willing to pay.",
          "I analysed 76.8 million daily shelf prices for eight Toronto banners in Python and DuckDB, matched products item by item across stores, and benchmarked the results against Statistics Canada's CPI.",
          "The identical item costs a median 12.5% more at Loblaws than at its sister banner No Frills, while rivals Loblaws and Metro charge the exact same price on 40% of matched item-days. Market power shows up less in overt price moves than in pricing architecture: tiered banners, shared price points and reference prices. I translated the findings into a research memo, an Excel model and an executive presentation.",
        ],
        tags: [
          "Quantitative analysis",
          "Pricing strategy",
          "Market structure",
          "Executive presentations",
          "Python & Excel",
        ],
        photo: {
          src: "assets/images/headshot.png",
          alt: "Simran Kriplani portrait",
        },
        detail: {
          href: "case-studies/grocery-oligopoly.html",
          label: "Read the case study",
        },
        pdf: {
          href: "assets/case-studies/grocery-oligopoly.pdf",
          label: "View PDF",
        },
      },
      {
        slug: "brand-anthropomorphism",
        title:
          "Who's Really In Charge? Competence and Control in the age of AI",
        meta: "Research Assistant · Rotman School of Management",
        paragraphs: [
          "Consumers increasingly form judgments about brands that behave like people - including AI systems introduced as assistants, agents, or advisors. Understanding when that framing builds trust, and when it backfires, has real implications for how companies design and position AI-driven products.",
          "Working under Dr. Pankaj Aggarwal, I combined generative AI research tools with academic databases to synthesize more than 220 articles spanning consumer judgment and AI role framing, cutting research synthesis time by roughly 40%. From there, I analysed how the various social roles of AI influence consumer perception, agency, trust, and behaviour.",
          "This work formed the frontend of an academic manuscript, building arguments that are both rigorous and meaningful.",
        ],
        tags: [
          "Literature synthesis",
          "GenAI-assisted research",
          "Behavioural frameworks",
          "Academic & technical writing",
        ],
        photo: {
          src: "assets/images/headshot.png",
          alt: "Simran Kriplani portrait",
        },
        detail: {
          href: "case-studies/brand-anthropomorphism.html",
          label: "Read the case study",
        },
        pdf: {
          href: "assets/case-studies/brand-anthropomorphism.pdf",
          label: "View PDF",
        },
      },
      {
        slug: "counterfeits",
        title: "The Anatomy of a Fake: Counterfeits and the Consumer",
        meta: "Research Assistant · Rotman School of Management",
        paragraphs: [
          "Why do some counterfeits feel more authentic than others?",
          "Drawing on research in consumer psychology, this case study examines how we attach symbolic, emotional, and even moral meaning to counterfeit goods. Understanding our perception of these products has real implications for how brands communicate authenticity, and how policy addresses counterfeit demand.",
          "Working under Dr. Pankaj Aggarwal, I helped navigate a series of studies isolating the specific cues that drive perceived authenticity between two otherwise identical counterfeits.",
          "This work formed the basis of a SSHRC-style grant proposal, with clear theoretical motivation, integration of prior literature, and proposed studies.",
        ],
        tags: [
          "Consumer Behaviour",
          "Contagion & Authenticity",
          "Research design",
          "Moral Psychology",
        ],
        photo: {
          src: "assets/images/headshot.png",
          alt: "Simran Kriplani portrait",
        },
        detail: {
          href: "case-studies/counterfeits.html",
          label: "Read the case study",
        },
        pdf: {
          href: "assets/case-studies/counterfeits.pdf",
          label: "View PDF",
        },
      },
    ],
    archive: [
      {
        slug: "look-good-feel-good",
        title:
          "Look Good, Feel Good? Behaviour Change Strategies to Dress with Intention",
        meta: "Essay · 2024",
        paragraphs: [
          "This project turned the question of personal style into a behavioural research prompt: how do clothing choices shape emotion, confidence, and identity in everyday life?",
          "I framed the work around the link between self-presentation and self-perception, exploring how our choices in dress can influence not just how others see us but how we feel in our own bodies and routines.",
          "The result was a reflective, research-informed piece that translated behavioural theory into a clear, accessible argument about intention, identity, and everyday rituals.",
        ],
        tags: ["Behavioural design", "Identity", "Self-concept"],
        photo: {
          src: "assets/images/headshot.png",
          alt: "Simran Kriplani portrait",
        },
        detail: {
          href: "in-the-archive/look-good-feel-good.html",
          label: "Read the work",
        },
      },
      {
        slug: "is-this-seat-taken",
        title: "Is this Seat Taken? A Behavioural Fix for Crowded Libraries",
        meta: "Reducing Inefficient Seat Search in UofT Libraries",
        paragraphs: [
          "I built and analyzed biodiversity and population genetics datasets in Python, R, and SQL, combining computational work with ecological interpretation to uncover meaningful patterns in species dynamics.",
          "The project emphasized clean data pipelines, cross-variable analysis, and visual storytelling, turning technical outputs into insight that could be discussed with scientists and non-specialists alike.",
          "The goal was not just to model complexity, but to make the patterns legible enough to guide interpretation and decision-making.",
        ],
        tags: ["Data analysis", "Biodiversity", "Python & R"],
        photo: {
          src: "assets/images/headshot.png",
          alt: "Simran Kriplani portrait",
        },
        detail: {
          href: "in-the-archive/is-this-seat-taken.html",
          label: "Read the work",
        },
      },
      {
        slug: "coffee-cup",
        title:
          "Comfort, Caffeine, Connection: The Cultural Impact of the Coffee Cup",
        meta: "Creative research · 2023",
        paragraphs: [
          "This project translated a dense scientific concept into a visually compelling story about how viruses can hijack host metabolism and reshape biological systems.",
          "I combined research synthesis, narrative framing, and multimedia production to make the topic accessible without losing scientific rigour or emotional resonance.",
          "The final piece used storytelling to make a complex biological mechanism memorable, engaging, and understandable to a broader audience.",
        ],
        tags: ["Science communication", "Storytelling", "Video"],
        photo: {
          src: "assets/images/coffee-cup.png",
          alt: "Simran Kriplani portrait",
        },
        detail: {
          href: "in-the-archive/coffee-cup.html",
          label: "Read the work",
        },
      },
      {
        slug: "wellness-experiment",
        title:
          "Cultivating Kindness Within: A Behavioural Experiment in Self-Compassion",
        meta: "Short film · 2023",
        paragraphs: [
          "This documentary followed a reflective journey through the Ma Moosh Ka Win Valley Trail, using landscape and movement to explore themes of place, memory, and belonging.",
          "The work blended visual storytelling with personal observation, focusing on how environment shapes perspective and how travel can become a mode of reflection as well as exploration.",
          "The result was a short film that paired narrative texture with rich visual atmosphere, turning a trip into a story about transition and connection.",
        ],
        tags: ["Documentary", "Travel", "Visual storytelling"],
        photo: {
          src: "assets/images/wellness.png",
          alt: "Simran Kriplani portrait",
        },
        detail: {
          href: "in-the-archive/wellness-experiment.html",
          label: "Read the work",
        },
      },
    ],
  },

  // "Try it yourself" decoy-pricing experiment between Case studies and Blog.
  // Visitors are randomly shown 3 plans (with the decoy) or 2 (without).
  experiment: {
    eyebrow: "Try it yourself · 30-second experiment",
    title: "Which plan would you sign up for?",
    intro:
      "A new café on Ossington is launching a membership. Pick the plan you'd actually buy. There's no wrong answer.",
    plans: [
      {
        id: "beans",
        name: "Beans at home",
        detail: "Two bags of beans roasted in the Junction, delivered monthly",
        price: "$32",
      },
      {
        id: "cafe",
        name: "Café pass",
        detail: "Ten handcrafted drinks a month at the café",
        price: "$45",
        decoy: true,
      },
      {
        id: "bundle",
        name: "Café pass + beans",
        detail: "Ten drinks a month at the café, plus two bags delivered",
        price: "$45",
      },
    ],
    pricePeriod: "/ month",
    groups: {
      decoy: {
        heading: "You were in the decoy group.",
        body: "Did you notice the café pass? It costs exactly the same as the café pass + beans, so almost no one picks it. It isn't there to be chosen. It's there to make the bundle look like a steal. Marketers call it a decoy.",
      },
      control: {
        heading: "You were in the control group.",
        body: "Half of visitors see a third plan: a café pass on its own for $45, the same price as the café pass + beans. Almost no one picks it, but simply being there pushes people toward the bundle. Marketers call it a decoy.",
      },
    },
    choices: {
      decoy: {
        bundle:
          "You went for the bundle, which is exactly what the decoy is designed to encourage.",
        beans:
          "You held out for the cheaper plan. The decoy didn't get you this time.",
        cafe: "You picked the decoy itself, which is rare: for the same $45, the bundle adds the beans.",
      },
      control: {
        bundle: "You chose the bundle with no decoy nudging you.",
        beans:
          "You chose the cheaper plan, the most common pick when there's no decoy.",
      },
    },
    study: {
      heading: "The classic result",
      body: "When Dan Ariely tested The Economist's subscription offer on 100 MIT students, adding a print-only option that nobody chose more than doubled the share picking the premium bundle.",
      groups: [
        {
          label: "With the decoy",
          rows: [
            { label: "Web only · $59", value: 16 },
            { label: "Print only · $125", value: 0 },
            { label: "Print + web · $125", value: 84, highlight: true },
          ],
        },
        {
          label: "Without the decoy",
          rows: [
            { label: "Web only · $59", value: 68 },
            { label: "Print + web · $125", value: 32, highlight: true },
          ],
        },
      ],
      source:
        "Ariely, Predictably Irrational (2008). The decoy effect was first documented by Huber, Payne & Puto (1982).",
    },
    closing:
      "How choices are presented can move behaviour more than the price itself. That's the space I work in.",
    links: {
      retry: "Try the other version",
      more: { href: "#case-studies", label: "See my case studies" },
    },
  },

  blog: {
    title: "Blog",
    intro:
      "Short reflections on consumer behaviour, decision-making, and the strategic lessons hiding inside everyday choices.",
    archiveHeading: "From the notebook",
    items: [
      {
        slug: "ladders-snakes",
        title: "When the Ladder Becomes the Snake",
        meta: "What happens to motivation when effort stops predicting outcomes",
        image: "assets/images/econ.png",
        summary:
          "A note on how framing, defaults, and mental models shape the way people respond to markets, brands, and product decisions.",
        body: [        ],
        link: {
          href: "blog-posts/ladders-snakes.html",
          label: "Read more",
        },
      },
      {
        slug: "gambling-fallacy",
        title: "Streaks, Beliefs, and Chip the Coin",
        meta: "Gambler's Fallacy and Hot Hand Effect",
        image: "assets/images/gambling.png",
        summary:
          "How our beliefs about streaks shape the stories we tell about chance, randomness, and intention.",
        link: {
          href: "blog-posts/gambling-fallacy.html",
          label: "Read more",
        },
      },
      {
        slug: "franklin",
        title: "We Didn't Build the House We Live In",
        meta: "The systems we inhabit and the choices that created them",
        image: "assets/images/franklin.png",
        summary:
          "What a pricing decision looks like when you start from how people actually compare options instead of how theory assumes they should.",
        body: [
        ],
        link: {
          href: "blog-posts/franklin.html",
          label: "Dive in",
        },
      },
            {
        slug: "money",
        title: "We Made Money. Money Made Us.",
        meta: "Field notes · 2026",
        image: "assets/images/money.png",
        summary:
          "What a pricing decision looks like when you start from how people actually compare options instead of how theory assumes they should.",
        body: [
        ],
        link: {
          href: "blog-posts/money.html",
          label: "Dive in",
        },
      },
      {
        slug: "scarcity",
        title: "When Scarcity Thinks for You: Financial Stress as a Cognitive Trap",
        meta: "Reflection · 2025",
        summary:
          "A reminder that cognition is not just about facts; it is also about the emotional comfort of the pattern.",
        link: {
          href: "from-the-notebook/scarcity.html",
          label: "Read more",
        },
      },
      {
        slug: "culture-bias",
        title: "One Size does NOT Fit All: Cultural Boundaries of Neuropsychological Testing",
        meta: "Rethinking the Cultural Boundaries of the Neuropsychological Testing",
        summary:
          "Why the most influential choices are often the ones that feel almost invisible in the moment.",
        link: {
          href: "from-the-notebook/culture-bias.html",
          label: "Read more",
        },
      },
            {
        slug: "financial-literacy",
        title: "Knowing Better Doesn't Mean Doing Better",
        meta: "How our beliefs, motivations and experiences shape the way we manage money.",
        summary:
          "A reminder that cognition is not just about facts; it is also about the emotional comfort of the pattern.",
        link: {
          href: "from-the-notebook/financial-literacy.html",
          label: "Read more",
        },
      },
    ],
  },

  creativeWork: {
    title: "Creative Space",
    intro:
      "Storytelling, media, and visual experiments that translate research into something people can feel, remember, and talk about.",
    items: [
      {
        slug: "meat-your-match",
        title: "Meat Your Match",
        meta: "Integrative Research Poster Project",
        summary: "A poster presenting research on microfluidic technologies for cultivated meat production.",
        media: {
          type: "image",
          src: "assets/images/B90-Poster.png",
          alt: "Meat Your Match integrative research poster",
          aspectRatio: "7 / 5",
        },
        link: {
          href: "creative-space/meat-your-match.html",
          label: "View the poster",
        },
      },
      {
        slug: "travel-video",
        title: "From City to Sanctuary",
        meta: "Travel Video",
        summary: "A Travel Video through the Ma Moosh Ka Win Valley Trail",
        media: {
          type: "image",
          src: "assets/images/travel.png",
          alt: "Travel video",
          aspectRatio: "16 / 9",
        },
        link: {
          href: "creative-space/travel-video.html",
          label: "Collaborate",
        },
      },
      {
        slug: "viral-masterminds",
        title: "Viral Masterminds",
        meta: "Multimedia documentary",
        summary: "The effects of a viral infection on host metabolism and energy diversion.",
        media: {
          type: "image",
          src: "assets/images/viral.png",
          alt: "Viral Masterminds multimedia documentary",
          aspectRatio: "16 / 9",
        },
        link: {
          href: "creative-space/viral-masterminds.html",
          label: "See Video",
        },
      },
      {
        slug: "storybook",
        title: "Arlo & the Sea Monster",
        meta: "Children's story",
        summary: "A children's story about a little otter and a sea monster, blending humour, wordplay, and environmental science.",
        media: {
          type: "image",
          src: "assets/images/storybook.png",
          alt: "Arlo & the Sea Monster children's book",
          aspectRatio: "1 / 1",
        },
        link: {
          href: "creative-space/storybook.html",
          label: "Open placeholder",
        },
      },
    ],
  },

  about: {
    title: "About Me",
    bio: "I hold an Honours Bachelor of Science in Psychology and Biology at the University of Toronto, alongside the CFA Level I curriculum. That combination is deliberate: psychology gives me a working model of why people decide the way they do, biology trained me to treat every claim as a hypothesis to test, and the CFA program keeps that thinking anchored to how markets and companies actually behave. I'm most interested in the space where those three things meet - consumer behaviour, business and brand strategy, and the research underneath it all.",
    foundation: {
      heading: "I'm curious about how people think, make decisions, and interact with the world around them - and what those behaviours reveal about businesses, markets, and society.",
      credentials: [
        {
          icon: "education",
          label: "University of Toronto",
          value: "Honours Bachelor of Science",
          detail: "Psychology & Biology",
          distinctions: ["High Distinction", "Dean's List"],
        },
        {
          icon: "credential",
          label: "CFA Institute",
          value: "CFA Level I Candidate",
          detail: "February 2027 exam",
        },
      ],
    },
    experience: {
      heading: "Where I've explored",
      chapters: [
        {
          number: "01",
          label: "Rotman School of Management, UofT",
          title: "Consumer behaviour & market research",
          role: "Research Assistant · Dr. Pankaj Aggarwal",
          description: [
            "Dr. Aggarwal's research explores consumer-brand relationships and the metaphor of brands-as-people. I contributed to projects examining consumer judgment and decision-making, particularly AI role framing, brand anthropomorphism, and counterfeit consumption. My work spanned the research process, from theory development and literature synthesis to grant writing and manuscript preparation, exploring how people navigate trust, control, and agency.",
            "This experience sharpened two things I keep coming back to: how quickly people form intuitive, often irrational judgments, and how satisfying it is to turn a scattered pile of studies into one clear argument.",
          ],
          readMore: [
            {
              label: "Who's Really in Charge?",
              href: "case-studies/brand-anthropomorphism.html",
            },
            {
              label: "The Anatomy of a Fake",
              href: "case-studies/counterfeits.html",
            },
            {
              label: "Streaks, Beliefs, and Chip the Coin",
              href: "blog-posts/gambling-fallacy.html",
            },
          ],
          themes: ["AI & consumer perception", "Brand anthropomorphism", "Literature review & Grant Proposals"],
        },
        {
          number: "02",
          label: "UofT Psychosis Laboratory · Serum Institute of India",
          title: "Research & scientific inquiry",
          role: "Research Assistant",
          description:
            "Research experiences in both clinical and laboratory settings gave me an appreciation for structured inquiry, research integrity, and evidence-based thinking - principles I continue to carry into my approach to behavioural research and understanding human decision-making.",
          themes: ["Research ethics", "Diagnostics", "Data Collection & Analysis"],
        },
        {
          number: "03",
          label: "SYNAPSE UofT & Psychological Health Society",
          title: "Leadership, communication, & storytelling",
          role: "Vice President of Communications & Marketing",
          description:
            "In these roles, I led a 15-person communications team that planned and executed 20+ campaigns across Instagram, X, and Facebook, making neuroscience and psychology accessible to a diverse student audience. Developing a consistent content strategy and brand voice, our team fostered an inclusive community and grew engagement by 50%.",
          themes: ["Student leadership", "Social Media & Marketing", "Scientific communication & storytelling"],
        },
      ],
    },
    skills: {
      heading: "What I bring",
      categories: [
        {
          icon: "research",
          name: "Research & behavioural insights",
          tags: [
            "Consumer psychology",
            "Literature synthesis",
            "Qualitative & quantitative research",
            "Survey and questionnaire design",
            "Behavioural research methods",
          ],
        },
        {
          icon: "data",
          name: "Business & quantitative analysis",
          tags: [
            "Market analysis",
            "Statistical analysis",
            "Econometrics",
            "Quantitative reasoning",
            "Customer journey mapping",
            "Data Visualization",
          ],
        },
        {
          icon: "narrative",
          name: "Communication & Storytelling",
          tags: [
            "Research narratives",
            "Business implications",
            "Campaign and content strategy",
            "Brand voice",
            "Presentations",
            "Strategic writing",
            "Web design",
          ],
        },
        {
          icon: "ai",
          name: "Technical & research tools",
          tags: [
            "Generative AI",
            "SQL",
            "Excel",
            "Python",
            "Research ethics",
          ],
        },
      ],
    },
    curiosity: {
      heading: "What keeps me curious",
      topics: [
        {
          name: "Consumer psychology",
          question:
            "How do perception, identity, and social influence shape what people buy and the brands they trust?",
        },
        {
          name: "Behavioural finance",
          question:
            "How do biases, heuristics, and emotion influence financial decisions and market behaviour?",
        },
        {
          name: "Markets & strategy",
          question:
            "How do consumer insight, positioning, and pricing shape competition and demand?",
        },
        {
          name: "Technology & decision-making",
          question:
            "How does interacting with AI change our perceptions of trust, competence, and control?",
        },
        {
          name: "Behavioural economics",
          question:
            "How can a better understanding of behaviour improve the way products and services are designed?",
        },
        {
          name: "Behavioural Public Policy",
          question:
            "How can insights into human behaviour inform policy-making, institutional design, and interventions to improve societal outcomes?",
        },
      ],
    },
  },

  contact: {
    title: "Contact",
    lede: "I'm currently looking for full-time roles in consumer strategy, insights, and market research. If you're working on a brand repositioning, a consumer insights problem, or just want to talk through a behavioural economics paper, I'd like to hear from you. Let's connect!",
    links: [
      {
        type: "email",
        label: "simrankriplani.work@gmail.com",
        sublabel: "Email",
        href: "mailto:simrankriplani.work@gmail.com",
      },
      {
        type: "phone",
        label: "+1 (365) 275-3626",
        sublabel: "Phone",
        href: "tel:+13652753626",
      },
      {
        type: "linkedin",
        label: "linkedin.com/in/simran-kriplani",
        sublabel: "LinkedIn",
        href: "https://www.linkedin.com/in/simran-kriplani/",
        external: true,
      },
    ],
  },

  footer: {
    name: "Simran Kriplani",
    location: "Toronto, Canada",
    updated: "Updated 2026",
  },
};
