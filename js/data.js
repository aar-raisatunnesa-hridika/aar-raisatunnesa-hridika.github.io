/**
 * ============================================================
 *  PORTFOLIO DATA — Aar Raisatunnesa Hridika
 *  Edit ONLY this file to add new projects, skills, papers,
 *  awards, clubs, or contact links. No HTML changes needed!
 * ============================================================
 */

const portfolioData = {
  personal: {
    brand: "ARH",
    name: "Aar Raisatunnesa Hridika",
    status: "4th Year · Term 2 · IoT & Robotics Engineering",
    role: "IoT & Robotics Engineering Student | Edge AI & Smart Systems Researcher",
    bio: "Undergraduate researcher in the Department of Internet of Things & Robotics Engineering at the University of Frontier Technology, Bangladesh (UFTB). Focused on building affordable, real-world IoT, Edge AI, smart healthcare, and environmental monitoring systems.",
    avatar: "https://avatars.githubusercontent.com/u/171263419?v=4",
    cvUrl: "assets/docs/Hridika_CV.pdf", // Place your CV PDF here (optional)
    stats: [
      { value: "4-2", label: "Year · Term" },
      { value: "2", label: "Publications" },
      { value: "UFTB", label: "Dept. of IRE" }
    ],
    aboutParagraphs: [
      "I am a 4th-year, Term 2 student pursuing a B.Sc. in Internet of Things & Robotics Engineering at the University of Frontier Technology, Bangladesh (UFTB).",
      "My research sits at the intersection of IoT hardware, lightweight Edge AI, smart healthcare, and environmental sustainability — turning sensor data and embedded systems into practical solutions for real-world challenges.",
      "This portfolio is actively growing — more projects, coursework, club activities, and thesis updates will be added soon."
    ],
    contactNote: "Open to research collaborations, IoT & Robotics projects, internships, and academic discussions. Reach out anytime on LinkedIn or add your email here."
  },

  socials: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/raisatunnesa-hridika-0960593ba",
      placeholder: false
    },
    {
      label: "GitHub",
      url: "https://github.com/aar-raisatunnesa-hridika",
      placeholder: false
    },
    {
      label: "Email (Add Email)",
      url: "",
      placeholder: true
    },
    {
      label: "ResearchGate / Scholar (Add Link)",
      url: "",
      placeholder: true
    }
  ],

  education: [
    {
      degree: "B.Sc. in Internet of Things & Robotics Engineering",
      institution: "University of Frontier Technology, Bangladesh (UFTB)",
      period: "4th Year, Term 2 (Ongoing)",
      details: "Focusing on IoT architectures, embedded systems, Edge AI, computer vision, and smart environmental monitoring."
    }
    // Add College / HSC / SSC entries here whenever ready
  ],

  skillCategories: [
    {
      title: "IoT, Embedded Systems & Hardware",
      items: [
        { name: "ESP32", muted: false },
        { name: "ESP32-CAM", muted: false },
        { name: "Arduino Uno", muted: false },
        { name: "Environmental Sensors", muted: false },
        { name: "Actuators", muted: false },
        { name: "+ Add more", muted: true }
      ]
    },
    {
      title: "AI, Machine Learning & Vision",
      items: [
        { name: "TensorFlow Lite", muted: false },
        { name: "MediaPipe Pose", muted: false },
        { name: "Edge ML", muted: false },
        { name: "AQI Prediction", muted: false },
        { name: "+ Add more", muted: true }
      ]
    },
    {
      title: "Programming Languages",
      items: [
        { name: "C", muted: false },
        { name: "C++", muted: false },
        { name: "Python", muted: false },
        { name: "Embedded C", muted: false },
        { name: "HTML / CSS / JS", muted: false },
        { name: "+ Add more", muted: true }
      ]
    },
    {
      title: "Tools, Web & Research",
      items: [
        { name: "Git & GitHub", muted: false },
        { name: "Real-Time Web Dashboards", muted: false },
        { name: "Technical Writing", muted: false },
        { name: "+ Add ROS / CAD / PCB", muted: true }
      ]
    }
  ],

  categories: [
    { id: "all", label: "All" },
    { id: "iot", label: "IoT & Embedded" },
    { id: "ai", label: "AI & ML" },
    { id: "robotics", label: "Robotics" },
    { id: "web", label: "Web & Systems" }
  ],

  projects: [
    {
      id: "asd-panic-detection",
      title: "Assistive Panic Attack Detection for ASD",
      subtitle: "IEEE RAAICON 2025 · IoT & Edge AI Healthcare",
      category: "iot",
      tags: ["ESP32-CAM", "Arduino Uno", "TensorFlow Lite", "MediaPipe Pose"],
      badge: "IEEE Published",
      github: "",
      paper: "https://ieeexplore.ieee.org/document/11502258",
      summary: "Low-cost, real-time IoT and AI monitoring framework that detects panic attacks in children with Autism Spectrum Disorder (>92% accuracy) and alerts caregivers instantly.",
      fullDescription: "Children with Autism Spectrum Disorder (ASD) can experience sudden panic attacks or meltdowns when caregivers are not nearby. This system combines ESP32 / ESP32-CAM modules, environmental sensors, and an Arduino Uno actuator unit with MediaPipe Pose landmark tracking and a lightweight TensorFlow Lite neural network to detect abnormal behaviors in real time.",
      highlights: [
        "Achieves >92% panic/abnormal behavior detection accuracy with TensorFlow Lite + MediaPipe Pose",
        "Automated comforting actuator response (fan, lighting, speaker) triggered on detection",
        "Real-time caregiver web dashboard with live video feed, sensor analytics, and instant email alerts",
        "Co-authored and published at IEEE RAAICON 2025 (IEEE Xplore #11502258)"
      ],
      placeholder: false
    },
    {
      id: "air-quality-review",
      title: "IoT & AI Air Quality Monitoring & Purification",
      subtitle: "Published Review · Environmental IoT",
      category: "ai",
      tags: ["IoT Sensors", "AI / ML", "AQI Prediction", "Purification"],
      badge: "Journal Paper",
      github: "",
      paper: "",
      summary: "Comprehensive study covering low-cost IoT air quality monitoring networks, AI/ML-based AQI forecasting, and localized air purification systems for developing countries.",
      fullDescription: "Published in the Journal of Computer Science and Technological Enquiry, this review analyzes the three core pillars needed to tackle urban air pollution in developing regions: hyper-local IoT sensing nodes, predictive machine learning forecasting models, and energy-efficient localized purification systems.",
      highlights: [
        "Evaluates low-cost particulate and gas sensing architectures for dense urban environments",
        "Compares ML/DL forecasting approaches for proactive AQI alerting",
        "Proposes micro-level localized purification workflows connected to predictive thresholds"
      ],
      placeholder: false
    },
    {
      id: "employee-management-cpp",
      title: "Employee Management System",
      subtitle: "C++ · Object-Oriented Console Application",
      category: "web",
      tags: ["C++", "OOP", "Data Management"],
      badge: "GitHub Repo",
      github: "https://github.com/aar-raisatunnesa-hridika/Employeemanagment-system-",
      paper: "",
      summary: "Object-oriented employee management application built in C++ for managing employee records and structured administrative workflows.",
      fullDescription: "A C++ console-based Employee Management System implementing core object-oriented design patterns for organizing, updating, and querying employee information.",
      highlights: [
        "Written in C++ (employeemanagement.cpp)",
        "Structured record handling and management logic",
        "Public repository available on GitHub"
      ],
      placeholder: false
    },
    {
      id: "upcoming-project-2",
      title: "Project Slot #4 — Coming Soon",
      subtitle: "Reserved for your web, AI, or hardware project",
      category: "web",
      tags: ["Add Stack"],
      badge: "Open Slot",
      github: "",
      paper: "",
      summary: "Another open slot reserved for upcoming semester projects, hackathons, or lab assignments.",
      fullDescription: "This slot is ready inside js/data.js. Share your project details whenever you're ready to update.",
      highlights: [
        "Add problem statement & solution",
        "Add tech stack and key contributions"
      ],
      placeholder: true
    }
  ],

  publications: [
    {
      venue: "IEEE RAAICON 2025 · Conference Paper",
      title: "Lightweight IoT-Driven Panic Attack Detection and Caregiver Alert System for Autism Spectrum Disorder",
      authors: "M. R. H. Dipu, A. R. Hridika, M. S. Ahmed, M. T. Arif, S. C. Das, A. Salehin",
      abstract: "A low-cost, scalable IoT and AI-driven monitoring framework using ESP32/ESP32-CAM, environmental sensing, MediaPipe Pose, and TensorFlow Lite (>92% accuracy) to detect panic episodes in children with ASD, trigger calming actuators, and alert caregivers via email and a live web dashboard.",
      link: "https://ieeexplore.ieee.org/document/11502258",
      linkLabel: "View on IEEE Xplore",
      bibtex: `@inproceedings{dipu2025panic,
  author    = {Dipu, M. R. H. and Hridika, A. R. and Ahmed, M. S. and Arif, M. T. and Das, S. C. and Salehin, A.},
  title     = {Lightweight IoT-Driven Panic Attack Detection and Caregiver Alert System for Autism Spectrum Disorder},
  booktitle = {IEEE International Conference on Robotics, Automation, Artificial-Intelligence and Internet-of-Things (RAAICON)},
  year      = {2025},
  url       = {https://ieeexplore.ieee.org/document/11502258}
}`
    },
    {
      venue: "Journal of Computer Science and Technological Enquiry · Review Paper",
      title: "IoT and AI-Based Air Quality Monitoring, Prediction, and Localized Purification Systems in Developing Countries: A Review",
      authors: "Co-authored by Aar Raisatunnesa Hridika (full author list can be added)",
      abstract: "A comprehensive review exploring how low-cost IoT sensor networks, AI/ML-driven AQI forecasting, and localized purification systems can be combined to combat urban air pollution in developing regions.",
      link: "",
      linkLabel: "",
      bibtex: `@article{hridika_aqi_review,
  title   = {IoT and AI-Based Air Quality Monitoring, Prediction, and Localized Purification Systems in Developing Countries: A Review},
  journal = {Journal of Computer Science and Technological Enquiry}
}`
    }
  ],

  highlights: [
    {
      type: "RESEARCH · IEEE",
      title: "IEEE RAAICON 2025 Co-Author",
      description: "Co-authored a peer-reviewed conference paper on assistive IoT & Edge AI healthcare for Autism Spectrum Disorder.",
      placeholder: false
    },
    {
      type: "RESEARCH · JOURNAL",
      title: "Published Review Paper",
      description: "Co-authored a review on IoT & AI-based air quality monitoring, forecasting, and localized purification in developing countries.",
      placeholder: false
    },
    {
      type: "LEADERSHIP / CLUB (OPEN SLOT)",
      title: "Add Club, Volunteering or Role",
      description: "Share any robotics club, volunteer work, event organizing, or campus leadership roles to display here.",
      placeholder: true
    },
    {
      type: "AWARD / CERTIFICATION (OPEN SLOT)",
      title: "Add Competitions or Certificates",
      description: "Share any hackathons, scholarships, workshops, or online certifications you want highlighted.",
      placeholder: true
    }
  ]
};
