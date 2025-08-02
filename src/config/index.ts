import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Lendra Ahmad Radistya — Mobile & Web Developer",
  author: "Lendra Ahmad Radistya",
  description:
    "Fullstack Developer with expertise in frontend web development and comprehensive mobile app creation. I deliver intuitive user interfaces and scalable backend systems across various platforms.",
  lang: "en",
  siteLogo: "/1.jpg",
  navLinks: [
    { text: "Experience", href: "#experience" },
    { text: "Projects", href: "#projects" },
    { text: "About", href: "#about" },
  ],
  socialLinks: [
    { text: "LinkedIn", href: "www.linkedin.com/in/lendra-ahmad-radistya-b635b529a"},
    { text: "Github", href: "https://github.com/Drasticia" },
    { text: "Instagram", href: "https://www.instagram.com/lendrarr" },
  ],
  socialImage: "/zen-og.png",
  canonicalURL: "https://astro-zen.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Lendra Ahmad Radistya",
    specialty: "Mobile & Web Developer",
    summary:
      "Fullstack Developer with expertise in frontend web development and comprehensive mobile app creation. I deliver intuitive user interfaces and scalable backend systems across various platforms.",
    email: "lendra944@gmail.com",
  },
  experience: [
    {
      company: "Humic Engineering (Internship)",
      position: "Mobile Developer & Backend Contributor",
      startDate: "Sept 2024",
      endDate: "Nov 2024",
      summary: [
        "Developed a cross-platform mobile application for Humic Engineering using Flutter and Laravel, facilitating efficient interaction between administrators and members for project and membership management.",
        "Implemented responsive and intuitive mobile UI from design mockups using Flutter, ensuring a seamless user experience across Android and Desktop devices.",
        "Integrated real-time data access between the mobile application and web services via RESTful APIs, ensuring smooth communication and data consistency.",
        "Contributed to backend development and system planning, managing membership, project galleries, and information display.",
        "Participated actively in the initial planning phase and final testing to ensure application stability and meet project requirements."
      ],
    },
    {
      company: "DISKOMINFO Kota Tasikmalaya (Internship)",
      position: "Frontend Developer",
      startDate: "Jun 2024",
      endDate: "Aug 2024",
      summary: [
        "Developed and implemented the user interface for the SIMPAN SPBE Kota Tasikmalaya website, an initiative designed to optimize knowledge management and enhance operational efficiency for government agencies.",
        "Translated UI/UX designs into responsive and interactive web interfaces using Bootstrap, HTML, CSS, and JavaScript, ensuring a seamless user experience across various devices.",
        "Contributed to improving transparency and accountability of information exchange among government institutions by building a user-friendly frontend system.",
        "Collaborated with the backend team (using Laravel and MySQL) to ensure proper integration and functionality of the frontend."
      ],
    },
    {
      company: "Academic Project (Mobile Application Development Course)",
      position: "Mobile App Developer (Frontend Focus)",
      startDate: "Feb 2024",
      endDate: "Jun 2024",
      summary: [
        "Co-developed SAFE, a cross-platform mobile application using Flutter for disaster reporting and mitigation information dissemination, accessible on Android and iOS devices.",
        "Responsible for designing and implementing key user interface pages, including Home, Report, Report Received, Mitigation, Profile, and History Report, ensuring an intuitive and responsive user experience.",
        "Integrated Google Cloud APIs to accurately obtain user location data, enhancing the real-time disaster reporting functionality.",
        "Contributed to building features such as real-time disaster reporting linked to stakeholders, comprehensive mitigation information, latest disaster news, and interactive maps for visualization (utilizing Firebase for backend data management)."
      ],
    },
    {
      company: "Academic Project (Information Technology Project Course)",
      position: "Backend Developer",
      startDate: "Sept 2024",
      endDate: "Jan 2024",
      summary: [
        "Developed the core backend system for HealthSave, a web-based information system designed to automate patient data management for Apotek Setiabudhi, addressing issues of manual processes and data integrity.",
        "Implemented robust database schemas and server-side logic using Laravel and MySQL to enable centralized patient data storage, comprehensive treatment history tracking, and efficient daily patient report generation.",
        "Responsible for ensuring data security, optimizing database operations, and managing the backend processes to enhance operational efficiency and data accuracy.",
        "Collaborated closely with the frontend team to ensure seamless data flow and system functionality, applying project management principles from planning to system integration."
      ],
    },
  ],
  projects: [
    {
      name: "Member HUMIC",
      summary: "A cross-platform mobile & web app (Flutter, Laravel) for streamlined project and membership management, facilitating admin-member interaction for Humic Engineering.",
      linkPreview: "https://www.figma.com/design/cds5iQxSSlCE8Dk18WicuM/Website-Member-HKI?node-id=189-2&t=1n0zuHHqFXG9yWUS-1",
      linkSource: "https://github.com/Drasticia/MemberHumicApp.git",
      image: "/HumicApp.png",
    },
    {
      name: "SIMPAN SPBE Kota Tasikmalaya Website",
      summary: "Developed a responsive government website frontend (Bootstrap, HTML, CSS, JS) to optimize knowledge management and enhance operational efficiency.",
      linkPreview: "https://simpan-spbe.tasikmalayakota.go.id",
      linkSource: "",
      image: "/simpan.png",
    },
    {
      name: "SAFE - Disaster Reporting App",
      summary: "A cross-platform mobile app (Flutter, Google Cloud APIs, Firebase) for real-time disaster reporting, mitigation info, and interactive maps on Android & iOS.",
      linkPreview: "https://www.figma.com/design/twTizmqCaBf5CQ8Ja20F1T/emergencyApp?node-id=0-1&t=b4ZQ8UHdoIit5XLB-1",
      linkSource: "https://github.com/Drasticia/FirstAppMobile/tree/main/apptubes",
      image: "/Project Mobile.png",
    },
    {
      name: "HealthSave",
      summary: "Developed the core backend system (Laravel, MySQL) for a web-based patient data management system for Apotek Setiabudhi, focusing on data storage, treatment tracking, and reporting.",
      linkPreview: "https://www.figma.com/proto/X4w3K1xyUOxEzHyJqe6KaF/Protein-Web-Design?node-id=284-3&starting-point-node-id=284%3A3", 
      linkSource: "https://github.com/Drasticia/HealtSaveWeb.git",
      image: "/healthweb.png",
    },
  ],
  about: {
    description: `
      Hi, I'm Lendra Ahmad Radistya, a versatile Fullstack Developer passionate about building impactful web and mobile applications. With a strong foundation in frontend web development and full-stack mobile expertise, I enjoy creating intuitive user experiences while also ensuring robust backend functionality. I'm always eager to learn new technologies and contribute to meaningful projects.
    `,
    image: "/1.jpg",
  },
  skills: [
    {
      category: "Frameworks & Libraries",
      items: ["Flutter", "Laravel", "React", "Bootstrap", "Tailwind"],
    },
    {
      category: "Programming Languages",
      items: ["Dart", "PHP", "JavaScript", "HTML", "CSS"],
    },
    {
      category: "Databases",
      items: ["MySQL", "Firebase Firestore"],
    },
    {
      category: "Tools & Platforms",
      items: ["Git", "GitHub", "Figma", "VS Code", "Postman"],
    },
    {
      category: "Concepts",
      items: ["RESTful APIs", "UI/UX Design Principles", "Responsive Design", "Object-Oriented Programming"]
    }
  ],
};

// #5755ff
