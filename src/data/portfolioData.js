export const portfolioData = {
  personalInfo: {
    name: "Amey Firke",
    title: "Full-Stack Java & MERN Developer",
    email: "amey.firke007@gmail.com",
    phone: "+91 9833430995",
    github: "https://github.com/ameyfirke007",
    linkedin: "https://linkedin.com/in/amey-firke-placeholder", // Editable placeholder
    location: "Mumbai, India",
    timezone: "IST (UTC+5:30)",
    availability: "Open to internships and product-focused opportunities",
    resumePath: "/resume.pdf", // Editable placeholder path
    profile: "Product-minded Software Developer proficient in building end-to-end applications using the MERN stack and Spring Boot/SQL ecosystems. Combines a strong technical toolkit in JavaScript and Java with a keen interest in UI/UX wireframing and responsive design. Experienced in transforming initial wireframes and design concepts into functional, high-performance web applications within collaborative, fast-paced environments."
  },
  skills: [
    {
      category: "Languages",
      icon: "Code",
      description: "Core languages for building application structures, logic, and database schemas.",
      skills: [
        { name: "Java", level: "Strong foundation" },
        { name: "JavaScript (ES6+)", level: "Strong foundation" },
        { name: "SQL", level: "Comfortable" },
        { name: "HTML5", level: "Production practice" },
        { name: "CSS3", level: "Production practice" }
      ]
    },
    {
      category: "Frameworks & Libraries",
      icon: "Layers",
      description: "Ecosystems and tools used to construct web app architectures and responsive interfaces.",
      skills: [
        { name: "React.js", level: "Production practice" },
        { name: "Node.js", level: "Comfortable" },
        { name: "Express.js", level: "Comfortable" },
        { name: "Spring Boot", level: "Strong foundation" },
        { name: "Vanilla JS", level: "Strong foundation" }
      ]
    },
    {
      category: "Databases",
      icon: "Database",
      description: "Engines to structure, query, and manage application data store environments.",
      skills: [
        { name: "MongoDB", level: "Comfortable" },
        { name: "MySQL", level: "Strong foundation" }
      ]
    },
    {
      category: "Tools & Technologies",
      icon: "Cpu",
      description: "Development tools and connection standards powering integration.",
      skills: [
        { name: "Git", level: "Production practice" },
        { name: "GitHub", level: "Production practice" },
        { name: "Postman", level: "Comfortable" },
        { name: "REST APIs", level: "Strong foundation" },
        { name: "JSON", level: "Production practice" }
      ]
    },
    {
      category: "Design & Wireframing",
      icon: "Figma",
      description: "User-centric UI/UX and layouts framing interface architectures.",
      skills: [
        { name: "UI/UX Design Thinking", level: "Comfortable" },
        { name: "Wireframing", level: "Comfortable" },
        { name: "Component Architecture", level: "Strong foundation" }
      ]
    },
    {
      category: "Core Concepts",
      icon: "BookOpen",
      description: "Fundamental engineering theories driving cleaner, scalable programs.",
      skills: [
        { name: "Object-Oriented Programming (OOP)", level: "Strong foundation" },
        { name: "Database Management Systems (DBMS)", level: "Strong foundation" },
        { name: "Operating Systems (OS)", level: "Strong foundation" },
        { name: "Software Engineering", level: "Strong foundation" }
      ]
    }
  ],
  projects: [
    {
      id: "bookbridge",
      title: "BookBridge",
      subtitle: "Digital Academic Book Marketplace",
      tags: ["Java", "Spring Boot", "MySQL", "REST APIs", "Hibernate", "React.js"],
      category: "Full Stack",
      github: "https://github.com/ameyfirke007/Book-Bridge",
      live: "#", // Placeholder
      status: "Production Ready",
      featured: true,
      imageGlow: "from-blue-600/30 to-purple-600/30",
      summary: "A full-stack web marketplace tailored for college students to list, browse, and exchange second-hand academic books within campus communities.",
      description: "Engineered a robust backend architecture using Spring Boot to manage core business logic, user authentication, and dynamic book inventories. Structured an optimized relational database schema in MySQL, implementing efficient data constraints to ensure seamless transactional integrity. Features an integrated academic chatbot assistant.",
      caseStudy: {
        overview: "BookBridge is a comprehensive campus web marketplace engineered to solve textbook accessibility. College students regularly buy expensive textbooks they only use for one semester, with no direct way to exchange them. BookBridge builds a centralized, secure directory matching buyers and sellers inside local college circles.",
        problem: "Inefficient and expensive pathways to acquire academic books, coupled with waste when students graduate or finish semesters and throw away resources. Local forums or text groups lack inventory tracking, transaction history, or specialized academic indexing.",
        goals: [
          "Implement campus-restricted listing and search functionalities",
          "Ensure transactional integrity using database constraints and Spring transactions",
          "Deliver conversational assistance via a book-recommendation chatbot"
        ],
        role: "Lead Full-Stack Developer",
        process: "Translated requirements into wireframes, mapped the DB relational constraints, implemented REST APIs with Spring Boot/Hibernate, and built a dynamic frontend dashboard with React.",
        architecture: {
          frontend: "React with modular state, tailwind styling, and real-time query rendering.",
          backend: "Spring Boot, RESTful APIs, Spring Security, Hibernate ORM.",
          database: "MySQL with strict Foreign Keys, Indices on book titles, and transaction boundaries."
        },
        chatbotDetails: "Built a customized chatbot utilizing regex pattern matches and NLP scripts to extract book titles, categories, and courses from informal chat inputs and return immediate store links.",
        challenges: "Concurrency issues when multiple students tried to claim a single copy. Resolved via database transactions at the Spring repository layer.",
        lessons: "Designing schemas with solid relational constraints up-front prevents complex data cleaning operations and transaction rollbacks down the road."
      }
    },
    {
      id: "rizzchat",
      title: "RizzChat",
      subtitle: "Real-Time Group Chat Platform",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT", "Tailwind CSS", "REST API"],
      category: "Full Stack",
      github: "https://github.com/ameyfirke007/RizzChat-FE",
      live: "https://rizzchat-007.web.app",
      status: "MVP Complete",
      featured: true,
      imageGlow: "from-pink-600/30 to-purple-600/30",
      summary: "A MERN-based real-time group chat application inspired by Discord, featuring instant messaging, media sharing, and secure user authentication.",
      description: "RizzChat is a real-time group messaging platform built using the MERN stack and Socket.IO. It enables users to create and join chat groups, exchange instant text messages, and share image snaps within conversations. The application focuses on delivering a smooth, responsive, and low-latency communication experience while demonstrating real-time web technologies and scalable backend architecture.",
      caseStudy: {
        overview: "RizzChat was developed to explore real-time web communication using WebSockets while building a modern group messaging platform similar to Discord's text channels. The project emphasizes scalability, responsiveness, and seamless user interaction.",
        problem: "Most beginner chat applications only support one-to-one messaging and rely on frequent polling, resulting in delayed updates. The goal was to build a real-time platform where users could communicate instantly in group conversations while also sharing images.",
        goals: [
          "Build a real-time group chat platform",
          "Implement WebSocket communication using Socket.IO",
          "Enable users to create and join multiple chat groups",
          "Support instant text messaging and image sharing",
          "Provide secure user authentication and session management",
          "Deliver a clean and responsive user interface"
        ],
        role: "Lead Full-Stack Developer",
        process: "Designed UI flows, implemented the real-time event model using Socket.IO, developed RESTful API endpoints for user accounts and groups, and integrated MongoDB storage with JWT authentication.",
        architecture: {
          frontend: "React with Tailwind CSS and Socket.IO-client for event-driven messaging.",
          backend: "Node.js with Express.js server managing REST APIs and Socket.IO endpoints.",
          database: "MongoDB for storing users, chat rooms, and messages."
        },
        challenges: "Managing multiple active Socket.IO connections and broadcasting messages efficiently across group chats, while synchronizing real-time updates and maintaining low latency.",
        lessons: "Mastered WebSocket event-driven programming with Socket.IO, session security using JWT, and designing scalable MongoDB schemas optimized for rapid message queries."
      }
    },
    {
      id: "vbs",
      title: "Virtual Banking System (VBS)",
      subtitle: "Secure Banking Management Application",
      tags: ["Java", "Spring Boot", "Spring MVC", "Spring Data JPA", "MySQL", "Thymeleaf", "Bootstrap", "Maven", "REST API"],
      category: "Full Stack",
      github: "https://github.com/ameyfirke007/VBS",
      live: "#",
      status: "MVP Complete",
      featured: false,
      imageGlow: "from-emerald-600/30 to-teal-600/30",
      summary: "A Spring Boot-based banking application that enables users to perform core banking operations through a secure and user-friendly interface.",
      description: "Virtual Banking System (VBS) is a full-stack banking application developed using Spring Boot to simulate essential banking services. It allows users to manage accounts, perform deposits, withdrawals, fund transfers, and view transaction history while ensuring secure data handling and efficient backend processing. The project demonstrates enterprise application development using the Spring ecosystem and relational databases.",
      caseStudy: {
        overview: "The Virtual Banking System was developed to replicate the core functionalities of a banking application while gaining practical experience with Spring Boot and enterprise-level backend development.",
        problem: "Traditional banking systems require secure, reliable, and efficient management of financial transactions. The objective was to build a simplified banking platform that handles essential banking operations while maintaining data integrity and a smooth user experience.",
        goals: [
          "Develop a secure banking management system",
          "Implement account creation and management",
          "Support deposits, withdrawals, and fund transfers",
          "Maintain transaction history",
          "Build a scalable backend using Spring Boot and MySQL"
        ],
        role: "Lead Backend Developer",
        process: "Designed and normalized database schemas, mapped entity relationships with Hibernate, implemented secure business logic layers with Spring Boot services, and built dynamic server-side interfaces using Thymeleaf and Bootstrap.",
        architecture: {
          frontend: "Thymeleaf templates styled with Bootstrap for a responsive banking console.",
          backend: "Spring Boot, Spring MVC controllers, and Spring Data JPA repository interfaces.",
          database: "MySQL database with normalized schemas for accounts, transactions, and user profiles."
        },
        challenges: "Designing normalized relationships between users, accounts, and transactions while maintaining strict integrity constraints to prevent double-spending or processing discrepancies during transfer operations.",
        lessons: "Deepened knowledge of the Spring ecosystem, database transaction management, enterprise application design patterns, and handling financial data fields securely."
      }
    },
    {
      id: "naysetu",
      title: "NaySetu",
      subtitle: "Legal Tech Mobile Application",
      tags: ["React Native", "JavaScript", "Node.js", "Express.js", "REST APIs"],
      category: "Mobile",
      github: "https://github.com/ameyfirke007/NAYSETU",
      live: "#", // Placeholder
      status: "MVP Complete",
      featured: false,
      imageGlow: "from-cyan-600/30 to-blue-600/30",
      summary: "A civic-minded mobile application designed to streamline public access to localized legal frameworks and environmental compliance data.",
      description: "Co-developed a highly responsive, cross-platform mobile user interface using React Native, translating wireframes into intuitive user flows. Integrated external REST APIs to fetch and display Indian environmental guidelines and disaster management resources.",
      caseStudy: {
        overview: "NaySetu is a civic legal-tech app providing simple, translated, and categorized environmental rules and protocols directly to citizens in India, helping communities navigate local laws and emergency situations.",
        problem: "Legal frameworks and disaster safety procedures are buried in massive government portals and obscure PDFs, making it nearly impossible for laypersons to find guidelines quickly during emergencies or compliance checks.",
        goals: [
          "Translate complex government legal briefs into responsive, searchable mobile cards",
          "Aggregate legal and relief data using external REST integrations",
          "Implement stable, high-performance offline capabilities for emergency protocols"
        ],
        role: "Co-Developer & Mobile Integration Engineer",
        process: "Designed UI prototypes, implemented screens in React Native, wrote the Axios API gateway layer, and developed local caching algorithms.",
        architecture: {
          frontend: "React Native with custom navigation, styling, and AsyncStorage caches.",
          backend: "Node.js and Express.js proxy API caching data feeds from official portals."
        },
        challenges: "Fetching and restructuring slow or poorly formatted data from external government endpoints. Solved by building a caching node proxy that cleaned and served queries in under 150ms.",
        lessons: "Learned mobile-first performance parameters, specifically managing network connectivity checks and image loading states."
      }
    },
    {
      id: "experiment-ai-search",
      title: "AuraQuery [Placeholder]",
      subtitle: "Semantic Code Indexer & Search",
      tags: ["React.js", "Node.js", "Vector DB", "OpenAI API"],
      category: "AI/ML",
      github: "#",
      live: "#",
      status: "In Concept",
      featured: false,
      imageGlow: "from-purple-600/30 to-pink-600/30",
      summary: "An interactive code analyzer that vectorizes structural schemas to answer documentation queries in natural language.",
      description: "A placeholder conceptual demo illustrating semantic indexing capabilities. Ideal for searching complex SQL schemas using conversational prompts.",
      caseStudy: {
        overview: "AuraQuery is an editable mockup showcasing AI integrations. It acts as an indexing utility parsing code comments and schemas into vector databases to facilitate conversational reference lookups.",
        problem: "Developers spend excessive hours reading documentation to locate table references or config models inside enterprise repositories.",
        goals: ["Vectorize schemas", "Serve interactive LLM search replies"],
        role: "Conceptual Engineer",
        process: "Designed API structures and mocked up Vector searches.",
        challenges: "Mocking real-time embeddings. Resolved through mock indexing nodes.",
        lessons: "Prompt engineering is optimized by clean, structured source comments."
      }
    }
  ],
  experience: [
    {
      role: "Head of Research & Development",
      organization: "Indian Society for Technical Education (ISTE) Student Chapter",
      location: "Terna Engineering College, Navi Mumbai",
      duration: "January 2026 – Present",
      points: [
        "Leading the technical R&D division to conceptualize, design, and oversee innovative software projects and technical workshops for a student body of members.",
        "Mentoring junior developers and cross-functional teams on modern tech stacks, architectural best practices, and effective project delivery workflows.",
        "Spearheading collaborative development initiatives and technical hackathon preparations, driving team performance and fostering a strong developer culture within the college chapter."
      ],
      tags: ["Technical Leadership", "Project Concept", "Mentoring", "Sprint Planning"]
    },
    {
      role: "Full-Stack Project Developer [Placeholder]",
      organization: "College Innovation Lab / Open Source Contributor",
      location: "Navi Mumbai, India",
      duration: "June 2024 – December 2025",
      points: [
        "Contributed code changes to local campus tools and university portal helper extensions.",
        "Created wireframes and interactive models for software planning sessions with 5+ colleagues.",
        "Implemented database schema optimizations in MySQL, reducing query execution latency for demo applications."
      ],
      tags: ["React.js", "MySQL", "UI Wireframing", "REST APIs"]
    }
  ],
  education: {
    degree: "Bachelor of Engineering (B.E.)",
    major: "Information Technology Engineering",
    school: "Terna Engineering College, Navi Mumbai (Mumbai University)",
    duration: "2023 – 2027",
    cgpa: "8.20 / 10.00",
    coursework: [
      "Operating Systems",
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Computer Networks & Network Design",
      "Software Engineering",
      "Web Development",
      "Object Oriented Programming (OOP)"
    ],
    activities: "Technical Lead at ISTE Student Chapter, Hackathon competitor, coding workshop coordinator."
  },
  certifications: [
    {
      title: "Full-Stack Developer Specialization [Placeholder]",
      issuer: "Coursera / Partner Institution",
      date: "Issued October 2025",
      credentialId: "CRED-FS-98334 [Placeholder]",
      link: "#",
      category: "Full Stack"
    },
    {
      title: "Java Developer Associate [Placeholder]",
      issuer: "Oracle Academy / Course Provider",
      date: "Issued March 2025",
      credentialId: "CRED-JAVA-007 [Placeholder]",
      link: "#",
      category: "Languages"
    }
  ],
  achievements: [
    {
      title: "ISTE Technical Head Appointment",
      description: "Selected to lead the Research & Development team at Terna Engineering College, managing a cohort of student builders.",
      date: "Jan 2026",
      category: "Leadership",
      metric: "Top position"
    },
    {
      title: "Internal Campus Hackathon [Placeholder]",
      description: "Led team of 4 developers to build a prototype civic portal, securing finalist position in environmental design track.",
      date: "Sept 2025",
      category: "Hackathon",
      metric: "Finalist"
    }
  ]
};
