export const portfolioData = {
  personal: {
    name: "Shashank Agarwal",
    firstName: "Shashank",
    lastName: "Agarwal",
    title: "Executive Trainee at NPCIL | Scientific Officer Grade 'C'",
    subtitles: [
      "Executive Trainee at NPCIL",
      "Scientific Officer Grade 'C' Track",
      "Former GET at Reliance Industries Ltd.",
      "Chemical Engineer & Full-Stack Developer"
    ],
    location: "India",
    email: "contact@shashankag.co.in",
    domain: "https://shashankag.co.in",
    github: "https://github.com/shashankagarwalgit",
    linkedin: "https://linkedin.com/in/shashankagarwalme",
    avatar: "https://cdn.shashankag.workers.dev/0:/profile.jpg",
    avatarFallback: "https://cdn.shashankag.co.in/0:/profile.jpg",
    bio: "Chemical Engineer serving as Executive Trainee at Nuclear Power Corporation of India Limited (NPCIL), transitioning to Scientific Officer Grade 'C'. Holds 11 months of industrial engineering experience as Graduate Engineer Trainee (GET) at Reliance Industries Ltd. in the Dahej Gas Cracker Plant, alongside refinery training at IOCL Mathura and full-stack software development skills."
  },
  stats: [
    { label: "Current Role", value: "NPCIL", sub: "Executive Trainee", tone: "primary" },
    { label: "Target Grade", value: "Grade 'C'", sub: "Scientific Officer", tone: "tertiary" },
    { label: "Prior Experience", value: "11 Months", sub: "Reliance Industries Ltd.", tone: "secondary" },
    { label: "Education", value: "B.Tech", sub: "Chemical Engineering", tone: "primary" }
  ],
  education: [
    {
      degree: "B.Tech in Chemical Engineering",
      institution: "Bachelor of Technology",
      description:
        "Comprehensive chemical engineering education with specialization in nuclear power systems, gas cracking operations, process design, thermodynamics, and plant safety.",
      highlights: [
        "Gas Cracking & Petrochemical Process Operations",
        "Nuclear Power Generation & Safety Containment Systems",
        "Process Simulation with Aspen HYSYS & Aspen Plus"
      ]
    }
  ],
  experience: [
    {
      id: "npcil",
      role: "Executive Trainee → Scientific Officer Grade 'C'",
      company: "Nuclear Power Corporation of India Limited (NPCIL)",
      location: "India",
      period: "Present",
      type: "Nuclear & Process Engineering",
      category: "engineering",
      tone: "primary",
      icon: "Nuclear",
      description:
        "Undergoing the comprehensive Executive Trainee program at NPCIL, preparing for advancement to Scientific Officer Grade 'C' in nuclear power generation systems and safety operations.",
      keyPoints: [
        "Specialized training in nuclear power plant systems, thermal hydraulics, and plant safety containment.",
        "Rigorously analyzing operational process variables, radiation safety standards, and plant protocols.",
        "Advancing to Scientific Officer Grade 'C' upon completion of executive training."
      ],
      skills: ["Nuclear Power Systems", "Process Safety", "Thermal Hydraulics", "Plant Operations", "Quality Control"]
    },
    {
      id: "ril",
      role: "Graduate Engineer Trainee (GET)",
      company: "Reliance Industries Ltd. (RIL)",
      location: "Dahej, Gujarat, India",
      period: "11 Months",
      type: "Petrochemical Engineering",
      category: "engineering",
      tone: "secondary",
      icon: "Industry",
      description:
        "Served 11 months as Graduate Engineer Trainee at Reliance Industries Ltd. in the world-scale Gas Cracker Plant at Dahej, Gujarat.",
      keyPoints: [
        "Hands-on operational engineering experience in continuous ethylene and propylene gas cracking units.",
        "Monitored process variables, high-pressure furnace operations, distillation columns, and compressor systems.",
        "Collaborated on unit troubleshooting, process safety management (PSM), and plant yield optimization."
      ],
      skills: ["Gas Cracker Plant", "Ethylene & Propylene", "Distillation Columns", "Process Safety (PSM)", "Plant Yield"]
    },
    {
      id: "iocl",
      role: "Chemical Engineering Intern",
      company: "Indian Oil Corporation Limited (IOCL)",
      location: "Mathura Refinery, India",
      period: "Industrial Internship",
      type: "Petroleum Refining",
      category: "engineering",
      tone: "tertiary",
      icon: "Refinery",
      description:
        "Gained direct hands-on exposure to continuous crude oil distillation and petroleum refining plant operations.",
      keyPoints: [
        "Explored Crude Distillation Units (CDU / VDU) and downstream petroleum processing operations.",
        "Observed quality control testing and process variable optimization under senior plant engineers.",
        "Understood industrial safety procedures, hazard mitigation protocols, and unit efficiency analysis."
      ],
      skills: ["Petroleum Refining", "Crude Distillation", "Quality Control", "Aspen HYSYS", "Process Safety"]
    },
    {
      id: "software",
      role: "Full-Stack Web Developer & Open Source Creator",
      company: "Independent Software Projects",
      location: "Remote / Self-Directed",
      period: "2023 – Present",
      type: "Software Engineering",
      category: "software",
      tone: "primary",
      icon: "Code",
      description:
        "Architecting and engineering full-stack web applications with modern JavaScript frameworks, Material 3 design systems, and cloud deployments.",
      keyPoints: [
        "Engineered SHA.CT.WS, a high-performance URL shortener & customizable bio link platform.",
        "Built CodeWith, an interactive JavaScript execution notebook for developers.",
        "Implemented Google Material 3 design tokens, fluid animations, and cross-platform performance optimizations."
      ],
      skills: ["React 19", "JavaScript (ES6+)", "Node.js", "Tailwind CSS", "MUI v7", "Vite", "Git"]
    }
  ],
  projects: [
    {
      id: "shactws",
      title: "SHA.CT.WS",
      subtitle: "URL Shortener & Bio Links Platform",
      category: "Web Platform",
      featured: true,
      tone: "primary",
      description:
        "High-performance URL shortening service and customizable bio-link hub engineered for instant link routing, clean analytics presentation, and responsive multi-device access.",
      tags: ["React", "JavaScript", "Web Platform", "Responsive UI"],
      link: "https://sha.ct.ws",
      github: "https://github.com/shashankagarwalgit"
    },
    {
      id: "codewith",
      title: "CodeWith",
      subtitle: "Interactive JavaScript Notebook Platform",
      category: "Developer Tool",
      featured: true,
      tone: "tertiary",
      description:
        "Browser-based interactive JavaScript execution notebook allowing developers to write, run, and inspect code snippets smoothly in a clean distraction-free workspace.",
      tags: ["JavaScript (ES6+)", "React", "Interactive Sandbox", "Developer UX"],
      link: "https://codewith.shashankag.co.in",
      github: "https://github.com/shashankagarwalgit"
    },
    {
      id: "portfolio-m3",
      title: "Material You Portfolio",
      subtitle: "Dynamic Material 3 Web Architecture",
      category: "Portfolio App",
      featured: false,
      tone: "secondary",
      description:
        "Personal web portfolio built on a custom Google Material 3 dynamic color token engine supporting 4 seed palettes, Light/Dark modes, GPU-composited motion, and adaptive navigation.",
      tags: ["React 19", "Material 3", "MUI v7", "Tailwind CSS v4", "Framer Motion"],
      link: "https://shashankag.co.in",
      github: "https://github.com/shashankagarwalgit/portfolio"
    }
  ],
  skills: {
    engineering: [
      { name: "Nuclear & Power Systems (NPCIL)", level: 92, tag: "Reactor & Safety" },
      { name: "Gas Cracking & Petrochemicals (RIL)", level: 90, tag: "Ethylene / Furnace" },
      { name: "Process Safety (PSM) & Hazard Analysis", level: 92, tag: "Containment" },
      { name: "Aspen HYSYS & Aspen Plus", level: 88, tag: "Simulation" },
      { name: "Thermodynamics & Heat Transfer", level: 90, tag: "Thermal Hydraulics" },
      { name: "Petroleum Distillation (IOCL)", level: 86, tag: "CDU / VDU" }
    ],
    webDevelopment: [
      { name: "JavaScript (ES6+)", level: 92, tag: "Core Language" },
      { name: "React 19", level: 90, tag: "SPA & Hooks" },
      { name: "HTML5 & CSS3", level: 95, tag: "Semantic & Grid" },
      { name: "Tailwind CSS", level: 88, tag: "Design Systems" },
      { name: "Material-UI (MUI)", level: 88, tag: "Material 3" },
      { name: "Node.js", level: 80, tag: "Runtime & APIs" },
      { name: "Framer Motion", level: 85, tag: "GPU Motion" },
      { name: "Git & GitHub", level: 90, tag: "CI & Versioning" }
    ]
  }
};
