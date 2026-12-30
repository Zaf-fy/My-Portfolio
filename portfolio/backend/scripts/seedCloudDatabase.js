const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const dns = require("dns");

try {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch (e) {}

// Load backend .env
dotenv.config({ path: path.join(__dirname, "../.env") });

const Profile = require("../models/Profile");
const SiteSetting = require("../models/SiteSetting");
const Project = require("../models/Project");
const Skill = require("../models/Skill");
const Experience = require("../models/Experience");
const Education = require("../models/Education");
const Service = require("../models/Service");
const Certificate = require("../models/Certificate");

const seedCloudDatabase = async () => {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    console.error("Error: MONGODB_URI is missing in backend/.env!");
    process.exit(1);
  }

  if (mongoURI.includes("localhost") || mongoURI.includes("127.0.0.1")) {
    console.error("Error: Local MongoDB URI detected. Seed script must use MongoDB Atlas cloud URI only.");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoURI, { dbName: "portfolio_db" });
    console.log("Connected to MongoDB Atlas.");

    // 1. Seed Main Profile
    await Profile.findOneAndUpdate(
      { profileKey: "main-profile" },
      {
        profileKey: "main-profile",
        name: "Mushraf Mohamed",
        professionalTitles: [
          "Full-Stack Developer",
          "React Developer",
          "Node.js Developer",
          "MongoDB Specialist",
          "Business Application Engineer"
        ],
        headline: "Crafting High-Performance Full-Stack Web Applications & Scalable APIs",
        shortBio: "Passionate Full-Stack Developer with expertise in React, Node.js, Express, and MongoDB Atlas. Focused on building modern, robust, and dynamic web applications.",
        fullBio: "I am a dedicated Software Engineer with a deep understanding of full-stack web architecture. From conceptualizing intuitive React dynamic interfaces to engineering robust Express REST APIs and designing optimized database schemas in MongoDB Atlas, I take pride in developing web applications that solve real-world operational problems efficiently.",
        email: "mushrafmohamed.dev@gmail.com",
        phone: "+94 77 123 4567",
        location: "Colombo, Sri Lanka",
        availabilityStatus: "available",
        profileImage: {
          url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
          publicId: "profile_avatar",
          altText: "Mushraf Mohamed Profile"
        },
        astralCharacterImage: {
          url: "/assets/astral-character.jpg",
          publicId: "astral_character_default",
          altText: "Mushraf Mohamed Astral Character"
        },
        resume: {
          url: "/resume.pdf",
          publicId: "resume_pdf",
          fileName: "Mushraf_Mohamed_CV.pdf"
        },
        socialLinks: {
          github: "https://github.com/mushrafmohamed",
          linkedin: "https://linkedin.com/in/mushrafmohamed",
          instagram: "https://instagram.com/mushraf_dev",
          twitter: "https://twitter.com/mushraf_dev",
          portfolio: "https://portfolio-mushraf.vercel.app"
        },
        statistics: {
          completedProjects: 18,
          technologiesUsed: 15,
          yearsExperience: 3
        },
        isPublished: true
      },
      { upsert: true, new: true }
    );
    console.log("Profile data inserted or updated.");

    // 2. Seed Site Settings
    await SiteSetting.findOneAndUpdate(
      { settingKey: "main-settings" },
      {
        settingKey: "main-settings",
        siteTitle: "Mushraf Mohamed | Dynamic Full-Stack Developer Portfolio",
        siteDescription: "Official developer portfolio of Mushraf Mohamed showcasing full-stack projects, React UI components, Express APIs, and cloud database integrations.",
        logo: {
          url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80",
          publicId: "site_logo",
          altText: "Portfolio Brand Logo"
        },
        favicon: {
          url: "/favicon.ico",
          publicId: "favicon_ico"
        },
        defaultTheme: "system",
        animationIntensity: "high",
        enableCustomCursor: true,
        enableParticles: true,
        enablePageTransitions: true,
        maintenanceMode: false,
        contactEmail: "mushrafmohamed.dev@gmail.com",
        contactPhone: "+94 77 123 4567",
        seo: {
          title: "Mushraf Mohamed - Full-Stack Developer",
          description: "Explore interactive full-stack projects built with React, Vite, Node.js, Express, Tailwind CSS, and MongoDB Atlas.",
          keywords: ["Full-Stack", "React", "Node.js", "MongoDB Atlas", "Portfolio", "Express", "Tailwind CSS", "Framer Motion"],
          ogImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80"
        },
        socialLinks: {
          github: "https://github.com/mushrafmohamed",
          linkedin: "https://linkedin.com/in/mushrafmohamed",
          instagram: "https://instagram.com/mushraf_dev",
          twitter: "https://twitter.com/mushraf_dev"
        }
      },
      { upsert: true, new: true }
    );
    console.log("Site settings inserted or updated.");

    // 3. Seed Projects
    const projectsData = [
      {
        title: "Employee Attendance Management System",
        slug: "employee-attendance-management-system",
        shortDescription: "Enterprise-grade employee attendance tracking, geolocation validation, payroll management, and interactive reporting dashboard.",
        fullDescription: "A comprehensive enterprise solution designed to digitize attendance management, streamline shift scheduling, calculate employee payrolls, and generate automated compliance reports.",
        businessProblem: "Organizations struggle with manual timekeeping, buddy punching, inefficient shift tracking, and errors in month-end payroll calculation.",
        solution: "Implemented automated location-verified clock-in/out, role-based dashboards for HR and staff, manual adjustment audit trails, and instant PDF/Excel export routines.",
        category: "Full Stack",
        technologies: [
          { name: "React", icon: "SiReact" },
          { name: "Node.js", icon: "SiNodedotjs" },
          { name: "Express", icon: "SiExpress" },
          { name: "PostgreSQL", icon: "SiPostgresql" },
          { name: "JWT", icon: "SiJsonwebtokens" },
          { name: "Vercel", icon: "SiVercel" },
          { name: "Render", icon: "SiRender" }
        ],
        features: [
          { title: "Employee & Admin Portals", description: "Granular control panels for staff self-service and management administration." },
          { title: "Location-Based Attendance", description: "GPS and IP validation during clock-in to prevent proxy attendance." },
          { title: "Payroll Management", description: "Automated salary processing incorporating overtime and attendance penalties." },
          { title: "Attendance Reports", description: "Visual graphs and downloadable PDF/Excel statements for audit compliance." },
          { title: "Manual Attendance & Logs", description: "HR override capabilities with tamper-proof activity logging." }
        ],
        challenges: [
          { title: "High Concurrency Peak Clock-Ins", description: "Thousands of employees logging in within a 10-minute shift start window.", solution: "Utilized indexed database queries, connection pooling, and optimistic caching." }
        ],
        coverImage: {
          url: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80",
          publicId: "attendance_cover",
          altText: "Employee Attendance Management Dashboard"
        },
        screenshots: [
          { url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80", publicId: "att_sc1", altText: "Admin Dashboard Overview", displayOrder: 1 },
          { url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80", publicId: "att_sc2", altText: "Payroll & Attendance Matrix", displayOrder: 2 }
        ],
        githubUrl: "https://github.com/mushrafmohamed/employee-attendance-system",
        liveUrl: "https://attendance-demo.vercel.app",
        databaseUsed: "PostgreSQL Cloud DB",
        status: "published",
        developmentStatus: "completed",
        featured: true,
        displayOrder: 1,
        projectDate: new Date("2025-11-15")
      },
      {
        title: "Production Management System",
        slug: "production-management-system",
        shortDescription: "Workflow-driven production task management, job order routing, rework management, and operational throughput tracking.",
        fullDescription: "An end-to-end industrial software tool designed for manufacturing teams to plan, assign, monitor, and audit multi-stage production operations in real time.",
        businessProblem: "Lack of visibility into bottlenecked production stages, delayed rework resolution, and uncoordinated employee task assignments.",
        solution: "Engineered dynamic single and multi-stage workflow pipelines, instant hold/resume status controls, and role-restricted task delegation boards.",
        category: "Full Stack",
        technologies: [
          { name: "React", icon: "SiReact" },
          { name: "Node.js", icon: "SiNodedotjs" },
          { name: "Express", icon: "SiExpress" },
          { name: "MongoDB", icon: "SiMongodb" },
          { name: "Mongoose", icon: "SiMongoose" },
          { name: "JWT", icon: "SiJsonwebtokens" },
          { name: "Vercel", icon: "SiVercel" },
          { name: "Render", icon: "SiRender" }
        ],
        features: [
          { title: "Admin & Employee Dashboards", description: "Tailored views for production managers and workshop staff." },
          { title: "Workflow-Based Projects", description: "Configurable multi-phase pipelines representing raw material to finished goods." },
          { title: "Progress & Rework Tracking", description: "Instant status updates on defective items requiring re-processing." },
          { title: "Hold & Resume Workflows", description: "Pause production steps with reason logging and resume approvals." },
          { title: "Role-Based Permissions", description: "Strict permission rules governing task state transitions." }
        ],
        challenges: [
          { title: "Complex State Machine Logic", description: "Handling nested workflow states without corrupting task dependencies.", solution: "Implemented Mongoose pre-save middleware and explicit state transition validations." }
        ],
        coverImage: {
          url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80",
          publicId: "production_cover",
          altText: "Production Management Workspace"
        },
        screenshots: [
          { url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80", publicId: "prod_sc1", altText: "Workflow Board View", displayOrder: 1 },
          { url: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80", publicId: "prod_sc2", altText: "Job Order Details", displayOrder: 2 }
        ],
        githubUrl: "https://github.com/mushrafmohamed/production-management-system",
        liveUrl: "https://production-demo.vercel.app",
        databaseUsed: "MongoDB Atlas (portfolio_db)",
        status: "published",
        developmentStatus: "completed",
        featured: true,
        displayOrder: 2,
        projectDate: new Date("2026-01-20")
      },
      {
        title: "Manuscript Tracker",
        slug: "manuscript-tracker",
        shortDescription: "Academic publication workflow system managing peer review cycles, plagiarism monitoring, APC tracking, and CAF record exports.",
        fullDescription: "A specialized portal built for academic journal publishers to track submitted manuscripts through multi-stage peer review, editorial decisioning, plagiarism checks, and fee collection.",
        businessProblem: "Academic publishing editors face fragmented communication with peer reviewers, untracked copyright forms, and delayed processing of author publishing charges.",
        solution: "Built a centralized manuscript repository featuring stage-by-stage status progression, dynamic filters, plagiarism report integration, and automated Excel reporting.",
        category: "Full Stack",
        technologies: [
          { name: "React", icon: "SiReact" },
          { name: "Node.js", icon: "SiNodedotjs" },
          { name: "Express", icon: "SiExpress" },
          { name: "MongoDB", icon: "SiMongodb" },
          { name: "Mongoose", icon: "SiMongoose" },
          { name: "Tailwind CSS", icon: "SiTailwindcss" }
        ],
        features: [
          { title: "Journal & Submission Portal", description: "Authors submit manuscripts while editors oversee review queues." },
          { title: "Status Configuration & Filters", description: "Filter manuscripts by review stage, journal category, or date range." },
          { title: "Plagiarism & CAF Tracking", description: "Monitor similarity index reports and Copyright Assignment Forms." },
          { title: "APC Payment Tracking", description: "Track Article Processing Charges and invoice statuses." },
          { title: "Excel & Data Export", description: "Instant batch data export for editorial board reporting." }
        ],
        challenges: [
          { title: "Heavy File Metadata & Stage Logs", description: "Managing multiple manuscript revision files and review records.", solution: "Designed efficient Mongoose schemas with indexed metadata and cloud asset pointers." }
        ],
        coverImage: {
          url: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=80",
          publicId: "manuscript_cover",
          altText: "Manuscript Tracking Portal Interface"
        },
        screenshots: [
          { url: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80", publicId: "ms_sc1", altText: "Editorial Pipeline Overview", displayOrder: 1 }
        ],
        githubUrl: "https://github.com/mushrafmohamed/manuscript-tracker",
        liveUrl: "https://manuscript-demo.vercel.app",
        databaseUsed: "MongoDB Atlas (portfolio_db)",
        status: "published",
        developmentStatus: "completed",
        featured: true,
        displayOrder: 3,
        projectDate: new Date("2026-03-10")
      },
      {
        title: "Dynamic Analytics & Insights Platform",
        slug: "dynamic-analytics-platform",
        shortDescription: "Lightweight privacy-focused visitor telemetry engine with real-time aggregation and custom dashboard visualization.",
        fullDescription: "A custom telemetry tool providing web administrators with zero-third-party tracking web traffic insights, hashed client IPs, session heatmaps, and event breakdown graphics.",
        businessProblem: "Commercial analytics suites impose high latency, heavy tracking scripts, and privacy compliance concerns.",
        solution: "Engineered an lightweight Express analytics endpoint coupled with MongoDB aggregations to log anonymized event streams without client performance degradation.",
        category: "Backend",
        technologies: [
          { name: "Node.js", icon: "SiNodedotjs" },
          { name: "Express", icon: "SiExpress" },
          { name: "MongoDB", icon: "SiMongodb" },
          { name: "Mongoose", icon: "SiMongoose" }
        ],
        features: [
          { title: "Anonymized IP Hashing", description: "HMAC-SHA256 client address hashing for strict privacy compliance." },
          { title: "Real-Time Event Stream", description: "Logs page views, project clicks, and contact conversions." }
        ],
        challenges: [],
        coverImage: {
          url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
          publicId: "analytics_cover",
          altText: "Analytics Dashboard"
        },
        screenshots: [],
        githubUrl: "https://github.com/mushrafmohamed/analytics-engine",
        liveUrl: "",
        databaseUsed: "MongoDB Atlas (portfolio_db)",
        status: "published",
        developmentStatus: "completed",
        featured: false,
        displayOrder: 4,
        projectDate: new Date("2026-05-01")
      }
    ];

    for (const proj of projectsData) {
      await Project.findOneAndUpdate(
        { slug: proj.slug },
        proj,
        { upsert: true, new: true }
      );
    }
    console.log("Projects inserted or updated.");

    // 4. Seed Skills
    const skillsData = [
      // Frontend
      { name: "React", slug: "react", category: "Frontend", level: "Advanced", icon: "SiReact", description: "Component architecture, Custom hooks, Context API, state management", relatedProjectCount: 10, displayOrder: 1 },
      { name: "JavaScript (ES6+)", slug: "javascript", category: "Programming Language", level: "Advanced", icon: "SiJavascript", description: "Async/await, Promises, Closure, DOM Manipulation, Event loop", relatedProjectCount: 15, displayOrder: 2 },
      { name: "Tailwind CSS", slug: "tailwind-css", category: "Frontend", level: "Advanced", icon: "SiTailwindcss", description: "Utility-first responsive layouts, custom design tokens, dark mode", relatedProjectCount: 12, displayOrder: 3 },
      { name: "Framer Motion", slug: "framer-motion", category: "Frontend", level: "Intermediate", icon: "SiFramer", description: "Page transitions, gesture animations, keyframes, spring motion", relatedProjectCount: 5, displayOrder: 4 },
      { name: "GSAP", slug: "gsap", category: "Frontend", level: "Intermediate", icon: "SiGreenstock", description: "ScrollTrigger, timeline orchestrations, SVG path animations", relatedProjectCount: 4, displayOrder: 5 },
      // Backend
      { name: "Node.js", slug: "nodejs", category: "Backend", level: "Advanced", icon: "SiNodedotjs", description: "Event-driven REST server creation, stream processing, middleware", relatedProjectCount: 14, displayOrder: 6 },
      { name: "Express.js", slug: "expressjs", category: "Backend", level: "Advanced", icon: "SiExpress", description: "Modular routing, security middleware, error handling, rate limiting", relatedProjectCount: 14, displayOrder: 7 },
      // Database
      { name: "MongoDB Atlas", slug: "mongodb-atlas", category: "Database", level: "Advanced", icon: "SiMongodb", description: "Mongoose schema design, indexes, aggregations, cloud management", relatedProjectCount: 12, displayOrder: 8 },
      { name: "PostgreSQL", slug: "postgresql", category: "Database", level: "Intermediate", icon: "SiPostgresql", description: "Relational tables, foreign keys, SQL queries, connection pools", relatedProjectCount: 4, displayOrder: 9 },
      // Tools & Deployment
      { name: "Git & GitHub", slug: "git-github", category: "Tools", level: "Advanced", icon: "SiGithub", description: "Version control, feature branching, pull requests, releases", relatedProjectCount: 18, displayOrder: 10 },
      { name: "Vercel & Render", slug: "vercel-render", category: "Deployment", level: "Advanced", icon: "SiVercel", description: "CI/CD automated deployment, environment variables, SPA routes", relatedProjectCount: 15, displayOrder: 11 }
    ];

    for (const skill of skillsData) {
      await Skill.findOneAndUpdate(
        { slug: skill.slug },
        skill,
        { upsert: true, new: true }
      );
    }
    console.log("Skills inserted or updated.");

    // 5. Seed Experience
    const experienceData = [
      {
        organisation: "TechInnovate Solutions",
        position: "Full-Stack Developer",
        employmentType: "Full-time",
        location: "Colombo, Sri Lanka",
        startDate: new Date("2024-06-01"),
        endDate: null,
        currentlyWorking: true,
        description: "Leading front-to-back web application development, designing REST APIs, and implementing scalable cloud database integrations.",
        responsibilities: [
          "Developed React applications with Framer Motion UI transitions and custom responsive design design systems.",
          "Architected Express.js API services connected to MongoDB Atlas clusters handling high-throughput visitor analytics.",
          "Implemented JWT authentication, rate limiting, and input sanitization to adhere to strict OWASP security standards."
        ],
        achievements: [
          "Reduced client page load latency by 45% using Vite bundle splitting and Lenis smooth scroll optimization.",
          "Delivered 3 major enterprise web systems within scheduled sprint deadlines."
        ],
        technologies: ["React", "Node.js", "Express", "MongoDB Atlas", "Tailwind CSS", "Vercel"],
        displayOrder: 1,
        isActive: true
      },
      {
        organisation: "DevCraft Digital Agency",
        position: "Frontend Developer Specialist",
        employmentType: "Full-time",
        location: "Remote",
        startDate: new Date("2023-01-01"),
        endDate: new Date("2024-05-31"),
        currentlyWorking: false,
        description: "Specialized in translating Figma wireframes into pixel-perfect, accessible, dynamic React web interfaces.",
        responsibilities: [
          "Created modular React component libraries styled with Tailwind CSS.",
          "Integrated third-party APIs and state management with Context API and Redux Toolkit."
        ],
        achievements: [
          "Built over 12 client portfolios and interactive web products with 100% positive user feedback."
        ],
        technologies: ["React", "JavaScript", "Tailwind CSS", "Framer Motion", "REST APIs"],
        displayOrder: 2,
        isActive: true
      }
    ];

    for (const exp of experienceData) {
      await Experience.findOneAndUpdate(
        { organisation: exp.organisation, position: exp.position },
        exp,
        { upsert: true, new: true }
      );
    }
    console.log("Experience inserted or updated.");

    // 6. Seed Education
    const educationData = [
      {
        institution: "University of Colombo School of Computing",
        degree: "Bachelor of Science (BSc) in Computer Science",
        fieldOfStudy: "Software Engineering & Database Management",
        studyMode: "Regular",
        startDate: new Date("2020-01-15"),
        endDate: new Date("2023-12-20"),
        currentlyStudying: false,
        grade: "First Class Honors",
        description: "Focused coursework in Data Structures & Algorithms, Distributed Systems, Database Architecture, and Web Development.",
        displayOrder: 1,
        isActive: true
      }
    ];

    for (const edu of educationData) {
      await Education.findOneAndUpdate(
        { institution: edu.institution, degree: edu.degree },
        edu,
        { upsert: true, new: true }
      );
    }
    console.log("Education inserted or updated.");

    // 7. Seed Services
    const servicesData = [
      { title: "Full-Stack Web Development", slug: "full-stack-web-development", shortDescription: "End-to-end custom web application engineering using React, Node.js, Express, and MongoDB Atlas.", fullDescription: "Complete architecture and development of scalable web solutions tailored for business needs.", icon: "HiCode", features: ["React & Vite Frontend", "Node.js REST APIs", "MongoDB Atlas Database", "Responsive & Mobile-First Design"], displayOrder: 1, isActive: true },
      { title: "React Frontend Development", slug: "react-frontend-development", shortDescription: "Modern, interactive, and high-performance user interface development with React and Tailwind CSS.", fullDescription: "Transforming design wireframes into fast, fluid, dynamic web interfaces.", icon: "HiDesktopComputer", features: ["State Management", "Framer Motion Animations", "Accessible UI Components", "SEO & Speed Optimization"], displayOrder: 2, isActive: true },
      { title: "Node.js REST API Development", slug: "nodejs-rest-api-development", shortDescription: "Secure, structured, and production-ready Express API creation with rate limiting and sanitization.", fullDescription: "Designing robust backends with authorization, payload validation, and cloud integrations.", icon: "HiServer", features: ["JWT Authentication", "Express Validator", "Rate Limiting & Helmet", "Cloud Database Integration"], displayOrder: 3, isActive: true },
      { title: "MongoDB Atlas Integration", slug: "mongodb-atlas-integration", shortDescription: "Database schema design, indexing, and high-availability MongoDB cloud database configuration.", fullDescription: "Optimizing data models and database queries for maximum performance.", icon: "HiDatabase", features: ["Mongoose Modeling", "Custom Aggregations", "Performance Indexing", "Cloud Security Rules"], displayOrder: 4, isActive: true },
      { title: "Existing System Enhancement", slug: "existing-system-enhancement", shortDescription: "Refactoring existing codebases, performance auditing, dark mode addition, and feature extensions.", fullDescription: "Upgrading legacy or basic web applications with state-of-the-art UI and server enhancements.", icon: "HiSparkles", features: ["Codebase Refactoring", "Dark/Light Theme System", "UI/UX Enhancements", "Bug Fixes & Security Audits"], displayOrder: 5, isActive: true }
    ];

    for (const service of servicesData) {
      await Service.findOneAndUpdate(
        { slug: service.slug },
        service,
        { upsert: true, new: true }
      );
    }
    console.log("Services inserted or updated.");

    // 8. Seed Certificates
    const certificatesData = [
      {
        title: "MongoDB Certified Developer Associate",
        issuer: "MongoDB University",
        issueDate: new Date("2024-03-15"),
        doesNotExpire: true,
        credentialId: "MDB-DEV-88992",
        verificationUrl: "https://university.mongodb.com/course_completion/mdb-dev-88992",
        certificateImage: {
          url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
          publicId: "cert_mongodb",
          altText: "MongoDB Developer Certificate"
        },
        displayOrder: 1,
        isActive: true
      },
      {
        title: "Full Stack Web Development Certification",
        issuer: "freeCodeCamp",
        issueDate: new Date("2023-08-10"),
        doesNotExpire: true,
        credentialId: "FCC-FS-44102",
        verificationUrl: "https://freecodecamp.org/certification/mushrafmohamed/full-stack",
        certificateImage: {
          url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
          publicId: "cert_fullstack",
          altText: "Full Stack Web Certificate"
        },
        displayOrder: 2,
        isActive: true
      }
    ];

    for (const cert of certificatesData) {
      await Certificate.findOneAndUpdate(
        { credentialId: cert.credentialId },
        cert,
        { upsert: true, new: true }
      );
    }
    console.log("Certificates inserted or updated.");

    console.log("Cloud database seeding completed.");
  } catch (error) {
    console.error("Cloud database seeding failed:", error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
};

seedCloudDatabase();
