
window.SITE = {
  // ---- Who you are ---------------------------------------------------------
  name: "Sean Turner",
  highlight: "Sean",              // the word in your name that gets the green marker
  role: "Software Engineer",
  location: "Raleigh, NC",
  headline: "Figuring out life one prompt at a time.",

  // Little identity tags shown in the hero.
  tags: ["Software engineer", "Movie buff", "Pizza connoisseur", "Beach Volleyballer"],

  // A short intro — professional, with a bit of you in it.
  intro: [
    "I'm a software engineer who ships products end-to-end — from clean, reliable backends to interfaces that feel effortless. I care about clarity, craft, and the people I build with.",
    "I also try to live my life to the fullest every single day! Scroll down for the work first, then the human behind it.",
  ],

  // Drop a PDF in this folder and point here to show a Résumé button. "" hides it.
  resumeUrl: "seanturner_resume.pdf",

  // ---- Selected work / projects -------------------------------------------
  //  Tip: add a repo or live URL to `link` / `demo` and a ↗ link appears on the card.
  projects: [
    {
      name: "The Parlor",
      blurb: "A real-time multiplayer party-game platform with a server-authoritative engine, in-room WebRTC voice chat, and no-account room-code joins that drop you right back into your seat after a disconnect.",
      tech: ["TypeScript", "React", "PartyKit", "LiveKit"],
      link: "https://github.com/seanturner06/Shithead-Card-Game",
      demo: "",
      featured: true,
    },
    {
      name: "TabFlux",
      blurb: "A Chrome extension that swaps your new-tab page for a clean, minimalist random fact — quietly boosting learning for ~20 daily users.",
      tech: ["JavaScript", "Chrome APIs", "Express"],
      link: "https://github.com/seanturner06/facts-chrome-extension",
      demo: "",
      featured: false,
    },
    {
      name: "Lemur Tracking System",
      blurb: "A desktop app that tracks lemur movement from live and recorded video using Lucas-Kanade optical flow, with Electron dashboards for zookeepers to spot behavior patterns and anomalies.",
      tech: ["Python", "OpenCV", "Electron", "SQLite", "WebRTC"],
      link: "https://github.com/seanturner06/LemurTracker",
      demo: "",
      featured: false,
    },
    {
      name: "Freshet",
      blurb: "A macOS menu-bar app that updates everything on your Mac from one place — Homebrew, casks, the App Store, npm globals, and Sparkle apps — and catches supply-chain hijacks by flagging any app that's suddenly signed by a different developer.",
      tech: ["Tauri", "Rust", "React", "TypeScript"],
      link: "https://github.com/seanturner06/mac-updater",
      demo: "",
      featured: true,
    },
    {
      name: "Forge — Training Log",
      blurb: "A dark, athletic strength-training app with a smart progression engine: it detects plateaus, recommends deloads or heavier sets from your recent history, and projects when you'll hit your goals.",
      tech: ["React", "TypeScript", "Tailwind", "Supabase", "Recharts"],
      link: "https://github.com/seanturner06/forge-training",
      demo: "",
      featured: true,
    },
  ],

  // ---- Experience (most recent first) -------------------------------------
  experience: [
    {
      role: "Software Engineer",
      company: "K4Connect",
      period: "Oct 2025 — Present",
      summary: "Building backend integrations on a 25-service platform that connects a B2B SaaS product to dozens of external systems across 50+ customer environments.",
      highlights: [
        "Built integrations syncing hundreds of thousands of records daily across 50+ customer environments.",
        "Designed reliability infrastructure — retries, incremental syncs, idempotent reconciliation, out-of-order event handling — cutting sync failures from ~8% to under 1%.",
        "Shipped 25 third-party API integrations (OAuth2, mutual TLS, signed webhooks, SFTP), cutting new-integration onboarding from ~4 weeks to ~1 week.",
      ],
    },
    {
      role: "B.S. in Computer Science",
      company: "North Carolina State University",
      period: "Graduated May 2025",
      summary: "Graduated with a 3.79 GPA, with a foundation across systems, algorithms, and full-stack development.",
      highlights: [],
    },
  ],

  // ---- Favorite movies -----------------------------------------------------
  movies: [
    { title: "The Departed", year: "2006", note: "Scorsese, Boston, and a perfect cast." },
    { title: "The Dark Knight", year: "2008", note: "The gold standard for the genre." },
    { title: "Interstellar", year: "2014", note: "Love, gravity, and a bookshelf." },
    { title: "Gone Girl", year: "2014", note: "Cool, sharp, and deeply unsettling." },
    { title: "Good Will Hunting", year: "1997", note: "How do you like them apples?" },
  ],

  // ---- Favorite TV shows ---------------------------------------------------
  shows: [
    { title: "Game of Thrones", note: "Loyalty, dragons, one unforgettable run." },
    { title: "The Sopranos", note: "The one that started prestige TV." },
    { title: "Peaky Blinders", note: "By order of the Peaky Blinders." },
    { title: "Ozark", note: "Tense from the very first minute." },
    { title: "Curb Your Enthusiasm", note: "Pretty, pretty, pretty good." },
  ],

  // ---- Favorite food -------------------------------------------------------
  food: [
    { name: "Homemade pizza", note: "Dough from scratch, every time" },
    { name: "Hot wings", note: "The hotter the better" },
    { name: "Hibachi steak & shrimp", note: "Yum yum sauce on everything" },
  ],

  // ---- Hobbies -------------------------------------------------------------
  hobbies: [
    { name: "Lifting", note: "Chasing the next PR." },
    { name: "Beach volleyball", note: "Sand, sun, and a good set." },
    { name: "Pickleball", note: "Competitive to a fault." },
    { name: "Reading", note: "Always mid-book." },
  ],

  // ---- Contact -------------------------------------------------------------
  email: "sean.turner.dev@gmail.com",
  links: {
    github: "https://github.com/seanturner06",
    linkedin: "https://www.linkedin.com/in/sean-turner-ncsu/",
    letterboxd: "", // e.g. https://letterboxd.com/yourusername — leave "" to hide
  },
};
