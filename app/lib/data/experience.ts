export interface ExperienceEntry {
  role: string;
  company: string;
  logo: string;
  type: string;
  period: string;
  location: string;
  highlights: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: "Backend Team Lead",
    company: "Studio20",
    logo: "/img/logo/studio20.jpg",
    type: "Full-time",
    period: "Jul 2025 – Present",
    location: "Kuala Lumpur · Hybrid",
    highlights: [
      "I meet with clients, write proposals and help them decide what to build. For SBF’s AI Knowledge Hub, I gave each site’s team control over which content the assistant can use and how much it can spend each month.",
      "I review code, mentor developers and run technical interviews.",
      "One change I made across our projects was to catch unsafe database migrations automatically before they reach production.",
    ],
  },
  {
    role: "Backend Developer",
    company: "Studio20",
    logo: "/img/logo/studio20.jpg",
    type: "Full-time",
    period: "Mar 2024 – Jul 2025",
    location: "Kuala Lumpur · Hybrid",
    highlights: [
      "I added e-invoicing to a hotel group’s booking and point-of-sale systems. When the software kept freezing, I traced it to the server running out of database connections and fixed it.",
    ],
  },
  {
    role: "Software Developer",
    company: "ViTrox Agritech Sdn. Bhd.",
    logo: "/img/logo/vitrox.jpg",
    type: "Part-time",
    period: "Jan 2024 – Present",
    location: "Remote",
    highlights: [
      "I built a Tauri desktop app that lets field teams work offline. It reconciles edits when the network returns, and each customer site can approve software updates independently.",
    ],
  },
  {
    role: "Industrial Trainee",
    company: "ViTrox Corporation Berhad",
    logo: "/img/logo/vitrox.jpg",
    type: "Internship",
    period: "Oct 2023 – Jan 2024",
    location: "Penang · On-site",
    highlights: ["Built an IoT dashboard in Nuxt 3 for live sensor data and device control."],
  },
  {
    role: "Data Entry",
    company: "i-SURVY SDN BHD",
    logo: "/img/logo/isurvy.jpg",
    type: "Part-time",
    period: "Feb 2022 – Jul 2024",
    location: "Remote",
    highlights: ["Automated report generation with Python, cutting manual processing time."],
  },
];
