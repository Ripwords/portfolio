export interface Project {
  title: string;
  client?: string;
  summary: string;
  need: string;
  approach: string;
  stack: string[];
  repo?: string;
  resource?: [string, string];
  diagram?: "hub" | "edge" | "repro" | "trader";
  screenshot?: { src: string; width: number; height: number; alt: string };
}

export const projects: Project[] = [
  {
    title: "SBF AI Knowledge Hub",
    client: "Singapore Business Federation",
    summary:
      "I built the search engine and chat assistant for SBF’s websites, along with a console where staff can publish content, test answers and track AI spending across sites.",
    need: "I built a shared search and chat service for SBF’s websites. Each site manages its own content and AI budget. Staff can review a new crawl while visitors keep searching the last published version.",
    approach:
      "A search stays on the current site. For a follow-up question in chat, the assistant can use the conversation to rewrite the question, check approved sites and cite the pages it used.",
    diagram: "hub",
    stack: ["TypeScript", "PostgreSQL", "pgvector", "Bun", "Elysia", "React", "AI SDK"],
  },
  {
    title: "Future Readiness Index",
    client: "Singapore Business Federation",
    summary:
      "I led the team building an assessment portal for Singapore businesses and walked the federation through our load tests before launch.",
    need: "The federation needed a portal that kept each company’s assessment private. Before launch, the client also needed evidence that the system could handle demand.",
    approach:
      "I scoped access by organisation and kept audit data separate from assessment transactions. I ran load tests with k6, fixed the bottlenecks they exposed and walked the client through the results. We resolved every finding from an independent penetration test before launch.",
    stack: ["Next.js", "Elysia", "PostgreSQL", "AWS", "k6"],
  },
  {
    title: "Offline field sync",
    client: "ViTrox Agritech",
    summary:
      "I built a desktop app that works offline. When it reconnects, it keeps the changes made in the field and in the office.",
    need: "A desktop app at a customer site and a web app in the office could both change the same records while the site was offline.",
    approach:
      "I stored changes locally in SQLite and queued them for sync. When connectivity returns, the app reconciles pending edits with cloud changes before writing them back. I also set up separate release channels so each site can approve updates on its own schedule.",
    stack: ["Tauri", "SQLite", "ElectricSQL", "Hono", "PostgreSQL"],
    diagram: "edge",
  },
  {
    title: "MyInvois SDK",
    client: "Studio20",
    summary:
      "A TypeScript library I wrote for a hotel group to submit e-invoices to Malaysia’s tax authority. We now use it on other projects at Studio20.",
    need: "A hotel group needed its booking and point-of-sale systems to submit invoices to Malaysia’s tax authority and track their status.",
    approach:
      "I packaged invoice creation, signing, submission and polling behind a typed API. Each organisation gets its own credentials, and each endpoint has its own rate limiter. Studio20 now uses the package in client projects.",
    stack: ["TypeScript", "Node.js", "Vitest"],
    repo: "MyInvoisClient",
    resource: ["npm package", "https://www.npmjs.com/package/@ripwords/myinvois-client"],
  },
  {
    title: "Hotel operations",
    client: "Studio20",
    summary:
      "I traced recurring production freezes to an exhausted database connection pool and fixed the issue for a hotel group.",
    need: "Hotel staff needed to coordinate bookings, housekeeping and restaurant orders across outlets. Freezes were interrupting day-to-day service.",
    approach:
      "I connected the property management system and point of sale through a shared, typed API. WebSockets deliver order updates as they happen. Tracking the freezes down to database connections let me address the cause in the shared backend.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "WebSockets"],
  },
  {
    title: "Fitness coaching",
    client: "Client project",
    summary: "Coaches can plan workouts on the web and follow progress from their clients’ phones.",
    need: "Coaches needed a shared view of workouts, health data and billing across a web dashboard and mobile app.",
    approach:
      "I generated API clients from the backend’s Swagger specification to keep both apps in sync. The mobile app connects to Apple HealthKit and Google Health Connect.",
    stack: ["React", "Expo", "NestJS", "PostgreSQL"],
  },
  {
    title: "Repro",
    summary:
      "A bug report includes an annotated screenshot and a replay of what happened just before the user clicked report.",
    need: "A screenshot can show what went wrong. Engineers also need to know how the user got there.",
    approach:
      "I isolated the widget in a Shadow DOM so the host page’s styles stay separate. A rolling buffer captures the last 30 seconds of interactions. Teams review reports in a self-hosted dashboard and can sync issues to GitHub.",
    stack: ["Preact", "Nuxt", "PostgreSQL", "Docker"],
    repo: "ReproJs",
    screenshot: {
      src: "/img/projects/repro.png",
      width: 2436,
      height: 1528,
      alt: "Repro’s homepage showing its feedback widget, session replay and browser extension features.",
    },
    resource: ["Documentation", "https://ripwords.github.io/ReproJs/"],
    diagram: "repro",
  },
  {
    title: "Luna Ultra Desktop",
    summary:
      "An unofficial desktop companion for the Insta360 Luna Ultra camera, available on macOS, Windows and Linux.",
    need: "Camera owners wanted to work with their Luna Ultra from a computer.",
    approach:
      "I used Tauri to package a shared Nuxt interface as a desktop application. I publish builds for both Apple Silicon and Intel Macs alongside Windows and Linux releases.",
    stack: ["Tauri", "Nuxt", "Three.js"],
    repo: "insta360-luna-ultra-desktop",
    screenshot: {
      src: "/img/projects/luna-gallery.webp",
      width: 1200,
      height: 863,
      alt: "Luna Ultra Desktop’s gallery of photos and videos grouped by date.",
    },
  },
  {
    title: "PhotobookGen",
    summary:
      "A Mac app that picks photos from a folder, groups them by event and lays them out in a book you can print.",
    need: "Choosing between near-identical shots and arranging hundreds of photos by hand makes it easy to leave a trip in a folder.",
    approach:
      "The app uses Apple Vision to rank photos, group similar frames and select a representative shot. It arranges the photos by event, then lets the photographer edit the layout and export it for printing.",
    stack: ["Apple Vision", "macOS"],
    repo: "photobook-generator",
    screenshot: {
      src: "/img/projects/photobook-editor.webp",
      width: 1280,
      height: 800,
      alt: "PhotobookGen’s editor showing a book cover, page layouts and a request to swap two photos.",
    },
  },
  {
    title: "AI Trip Planner",
    summary:
      "Travellers get an editable itinerary with places checked against Google Maps before they appear in the plan.",
    need: "Language models can suggest places that don’t exist or schedules that leave no time to get between stops.",
    approach:
      "The model proposes candidates. I resolve them through Google Places and use travel times to build the schedule. People travelling together can edit the plan and split expenses.",
    stack: ["Nuxt", "AI SDK", "Drizzle", "PostgreSQL"],
    repo: "ai-trip",
    screenshot: {
      src: "/img/projects/ai-trip.png",
      width: 2124,
      height: 1450,
      alt: "A Tokyo itinerary showing the stops for the day, travel times and estimated cost.",
    },
  },
  {
    title: "AI Trading Copilot",
    summary:
      "A self-hosted workspace for market research, portfolio reconciliation and paper trading.",
    need: "I wanted to follow a research run while it was happening and inspect the inputs behind each conclusion.",
    approach:
      "A FastAPI service connects to moomoo OpenD. The Nuxt interface streams charts, tool calls and analyst reports as structured events. Postgres stores checkpoints so research can resume across sessions.",
    stack: ["Nuxt", "FastAPI", "LangGraph", "PostgreSQL"],
    repo: "ai-trader",
    screenshot: {
      src: "/img/projects/ai-trader.png",
      width: 2166,
      height: 1412,
      alt: "The research dashboard showing which stock reports need an update.",
    },
    diagram: "trader",
  },
];
