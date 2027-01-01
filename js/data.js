/**
 * ============================================================
 *  PORTFOLIO DATA — Aar Raisatunnesa Hridika
 *  Edit ONLY this file to add new projects, skills, papers,
 *  leadership, awards, or contact details!
 * ============================================================
 */

const portfolioData = {
  personal: {
    name: "Aar Raisatunnesa Hridika",
    caption: "Raisatunnesa Hridika",
    academicLine: "Level-4 Term-2 @ IoT & Robotics Engineering, UFTB",
    roleLine: "Edge AI, Smart Healthcare & Environmental IoT • Researcher",
    bio: "My primary focus is on Internet of Things (IoT), Edge AI, assistive healthcare systems, and smart environmental monitoring. I'm passionate about turning embedded hardware and machine learning into practical solutions for real-world challenges — and this portfolio is actively growing with new projects and research.",
    avatar: "assets/img/avatar.jpg?v=2",
    cvUrl: "assets/docs/Hridika_CV.pdf",
    goals: [
      "Advance research in IoT & Edge AI healthcare monitoring systems",
      "Explore AI-driven AQI forecasting & localized purification frameworks",
      "Build thesis, robotics, and embedded systems projects (more coming soon)"
    ],
    techStack: [
      { name: "C / C++", muted: false },
      { name: "Python", muted: false },
      { name: "ESP32 / ESP32-CAM", muted: false },
      { name: "Arduino Uno", muted: false },
      { name: "TensorFlow Lite", muted: false },
      { name: "MediaPipe Pose", muted: false },
      { name: "Edge ML", muted: false },
      { name: "IoT Sensors", muted: false },
      { name: "HTML / CSS / JS", muted: false },
      { name: "Git / GitHub", muted: false },
      { name: "+ Add ROS / PCB / CAD", muted: true }
    ]
  },

  stats: [
    { value: "4-2", label: "Level · Term (UFTB)" },
    { value: "2", label: "Published Papers" },
    { value: "92%+", label: "Edge ML Accuracy" },
    { value: "IoT & AI", label: "Core Research" }
  ],

  education: [
    {
      period: "ONGOING · 4TH YEAR, TERM 2",
      degree: "B.Sc. in Internet of Things & Robotics Engineering",
      institution: "University of Frontier Technology, Bangladesh (UFTB)",
      details: "Focusing on IoT system architectures, embedded firmware, Edge AI, computer vision, and smart environmental monitoring.",
      placeholder: false
    },
    {
      period: "ADD YEAR (OPEN SLOT)",
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Add your college name here",
      details: "Share your college, group, passing year, or GPA whenever you want to add it.",
      placeholder: true
    }
  ],

  projects: [
    {
      id: "asd-panic-detection",
      icon: "fa-solid fa-heart-pulse",
      badge: "IEEE RAAICON 2025",
      title: "Assistive Panic Attack Detection for ASD",
      subtitle: "IoT & Edge AI Healthcare System",
      category: "iot",
      tags: ["ESP32-CAM", "Arduino Uno", "TensorFlow Lite", "MediaPipe Pose"],
      github: "",
      paper: "https://ieeexplore.ieee.org/document/11502258",
      summary: "Low-cost, real-time IoT and AI monitoring framework that detects panic attacks in children with Autism Spectrum Disorder (>92% accuracy) and alerts caregivers instantly.",
      fullDescription: "Children with Autism Spectrum Disorder (ASD) can experience sudden panic attacks or meltdowns when caregivers are not nearby. This system combines ESP32 / ESP32-CAM modules, environmental sensors, and an Arduino Uno actuator unit with MediaPipe Pose landmark tracking and a lightweight TensorFlow Lite neural network to detect abnormal behaviors in real time.",
      highlights: [
        "Over 92% detection accuracy using TensorFlow Lite + MediaPipe Pose",
        "Automated comforting actuators (fan, lighting, speaker) triggered immediately",
        "Real-time caregiver web dashboard with live video feed and email alerts",
        "Co-authored and published at IEEE RAAICON 2025 (IEEE Xplore #11502258)"
      ],
      placeholder: false
    },
    {
      id: "air-quality-review",
      icon: "fa-solid fa-wind",
      badge: "Journal Paper",
      title: "IoT & AI Air Quality Monitoring & Purification",
      subtitle: "Published Review · Environmental IoT",
      category: "ai",
      tags: ["IoT Sensors", "AI / ML", "AQI Prediction", "Purification"],
      github: "",
      paper: "",
      summary: "Comprehensive study covering low-cost IoT sensor networks, AI/ML-driven AQI forecasting, and localized air purification systems tailored for developing countries.",
      fullDescription: "Published in the Journal of Computer Science and Technological Enquiry, this review analyzes hyper-local IoT sensing nodes, predictive ML/DL forecasting models, and energy-efficient localized air purification frameworks for dense urban environments.",
      highlights: [
        "Evaluates low-cost particulate and gas sensing architectures",
        "Compares ML/DL forecasting approaches for proactive AQI alerting",
        "Explores micro-level localized purification workflows connected to AI predictions"
      ],
      placeholder: false
    },
    {
      id: "employee-management-cpp",
      icon: "fa-solid fa-laptop-code",
      badge: "GitHub Repo",
      title: "Employee Management System",
      subtitle: "C++ · Object-Oriented Console Application",
      category: "web",
      tags: ["C++", "OOP", "Data Management"],
      github: "https://github.com/aar-raisatunnesa-hridika/Employeemanagment-system-",
      paper: "",
      summary: "Object-oriented employee management application built in C++ for managing employee records and structured administrative workflows.",
      fullDescription: "A C++ console-based Employee Management System implementing structured object-oriented design patterns for organizing, updating, and querying employee information.",
      highlights: [
        "Written in C++ (employeemanagement.cpp)",
        "Structured record handling and management workflows",
        "Public repository live on GitHub"
      ],
      placeholder: false
    },
    {
      id: "upcoming-robotics-slot",
      icon: "fa-solid fa-robot",
      badge: "Open Slot",
      title: "Project Slot #4 — Coming Soon",
      subtitle: "Reserved for upcoming robotics / thesis project",
      category: "robotics",
      tags: ["Add Stack"],
      github: "",
      paper: "",
      summary: "Tell me about your thesis, robotics, or lab project anytime and I'll replace this card with full technical details and links.",
      fullDescription: "This slot is ready inside js/data.js. Share your project name, summary, stack, and repository/demo link to publish it live.",
      highlights: [
        "Add hardware / software architecture",
        "Add key metrics or outcomes",
        "Add GitHub repository or demo link"
      ],
      placeholder: true
    }
  ],

  publications: [
    {
      venue: "IEEE RAAICON 2025 • CONFERENCE PAPER",
      title: "Lightweight IoT-Driven Panic Attack Detection and Caregiver Alert System for Autism Spectrum Disorder",
      authors: "M. R. H. Dipu, A. R. Hridika, M. S. Ahmed, M. T. Arif, S. C. Das, A. Salehin",
      abstract: "A low-cost, scalable IoT and AI-driven monitoring framework using ESP32/ESP32-CAM, environmental sensing, MediaPipe Pose, and TensorFlow Lite (>92% accuracy) to detect panic episodes in children with ASD, trigger calming actuators, and alert caregivers via email and a live web dashboard.",
      link: "https://ieeexplore.ieee.org/document/11502258",
      linkLabel: "IEEE XPLORE",
      bibtex: `@inproceedings{dipu2025panic,
  author    = {Dipu, M. R. H. and Hridika, A. R. and Ahmed, M. S. and Arif, M. T. and Das, S. C. and Salehin, A.},
  title     = {Lightweight IoT-Driven Panic Attack Detection and Caregiver Alert System for Autism Spectrum Disorder},
  booktitle = {IEEE International Conference on Robotics, Automation, Artificial-Intelligence and Internet-of-Things (RAAICON)},
  year      = {2025},
  url       = {https://ieeexplore.ieee.org/document/11502258}
}`
    },
    {
      venue: "JCSTE • VOL. 2, ISSUE 2 (2026) • PUBLISHED REVIEW PAPER",
      title: "IoT and AI-Based Air Quality Monitoring, Prediction, and Localized Purification Systems in Developing Countries: A Review (2018–2026)",
      authors: "MD Rakib Hassan Dipu, Aar Raisatunnesa Hridika (Supervisor: Md. Ashiqussalehin)",
      abstract: "A comprehensive review exploring how low-cost IoT sensor networks, AI/ML-driven AQI forecasting, and localized purification systems can be combined to combat urban air pollution in developing regions (2018–2026).",
      link: "https://journals.noesispub.com/index.php/jcste/article/view/172",
      linkLabel: "READ PAPER (JCSTE)",
      bibtex: `@article{dipu2026jcste_aqi,
  author  = {Dipu, MD Rakib Hassan and Hridika, Aar Raisatunnesa},
  title   = {IoT and AI-Based Air Quality Monitoring, Prediction, and Localized Purification Systems in Developing Countries: A Review (2018--2026)},
  journal = {Journal of Computer Science and Technological Enquiry (JCSTE)},
  volume  = {2},
  number  = {2},
  year    = {2026},
  url     = {https://journals.noesispub.com/index.php/jcste/article/view/172}
}`
    }
  ],

  volunteering: [
    {
      meta: "OPEN SLOT • CLUB / LEADERSHIP",
      title: "Add Club or Organizing Role",
      org: "Organization / University Club",
      description: "Share any robotics club, society, or student leadership position you hold and I'll add it here.",
      placeholder: true
    },
    {
      meta: "OPEN SLOT • VOLUNTEERING",
      title: "Add Volunteering / Community Impact",
      org: "Event / Campaign Name",
      description: "Share any social work, event volunteering, or community initiative to showcase here.",
      placeholder: true
    }
  ],

  awards: [
    {
      meta: "2025 • IEEE PUBLICATION",
      title: "IEEE RAAICON 2025 Co-Author",
      org: "IEEE Xplore (#11502258)",
      description: "Co-authored a peer-reviewed conference paper on lightweight IoT & Edge AI panic attack detection for ASD.",
      placeholder: false
    },
    {
      meta: "JOURNAL PUBLICATION",
      title: "Published Environmental IoT Review",
      org: "Journal of Computer Science & Technological Enquiry",
      description: "Co-authored a review paper on IoT & AI-based air quality monitoring, forecasting, and localized purification.",
      placeholder: false
    },
    {
      meta: "OPEN SLOT • AWARD / COMPETITION",
      title: "Add Hackathon, Award or Scholarship",
      org: "Issuer / Competition",
      description: "Send any competition placement, scholarship, or honors to add here anytime.",
      placeholder: true
    },
    {
      meta: "OPEN SLOT • CERTIFICATION",
      title: "Add Online Course or Certificate",
      org: "Coursera / Google / IEEE / Other",
      description: "Send any verified certificate or workshop you want featured here.",
      placeholder: true
    }
  ],

  contact: [
    {
      icon: "fa-brands fa-linkedin-in",
      label: "LinkedIn",
      value: "linkedin.com/in/raisatunnesa-hridika-0960593ba",
      url: "https://www.linkedin.com/in/raisatunnesa-hridika-0960593ba",
      placeholder: false
    },
    {
      icon: "fa-brands fa-github",
      label: "GitHub",
      value: "github.com/aar-raisatunnesa-hridika",
      url: "https://github.com/aar-raisatunnesa-hridika",
      placeholder: false
    },
    {
      icon: "fa-regular fa-envelope",
      label: "Email (Open Slot)",
      value: "Send your email to connect here",
      url: "",
      placeholder: true
    },
    {
      icon: "fa-solid fa-location-dot",
      label: "Location",
      value: "University of Frontier Technology, Bangladesh (UFTB)",
      url: "",
      placeholder: false
    }
  ],

  footerLinks: [
    { label: "GITHUB", icon: "fa-brands fa-github", url: "https://github.com/aar-raisatunnesa-hridika" },
    { label: "LINKEDIN", icon: "fa-brands fa-linkedin", url: "https://www.linkedin.com/in/raisatunnesa-hridika-0960593ba" },
    { label: "IEEE PAPER", icon: "fa-solid fa-book-bookmark", url: "https://ieeexplore.ieee.org/document/11502258" }
  ]
};
