export const seedProfile = {
  slug: "primary",
  fullName: "Rajendra Chauhan",
  headline: "Full-Stack MERN & Next.js Developer",
  tagline:
    "Engineering production web platforms with Next.js, Node.js, and MongoDB — while pursuing B.Tech in CSE (Data Science).",
  summary:
    "Passionate MERN Stack Developer with practical experience in developing full-stack web applications using MongoDB, Express.js, React.js, and Node.js. Currently pursuing a B.Tech in Computer Science & Engineering (Data Science) at G.C.R.G. Group of Institutions, Lucknow (3rd Year), building on a Diploma in Computer Science (77%) and hands-on industry experience across React/Next.js frontend engineering and full-stack product delivery.",
  email: "rajendrasaidpur8052@gmail.com",
  phone: "630-676-1446",
  location: "Lucknow, Uttar Pradesh, India",
  availability: "Available for Software Engineer & Full-Stack Internships / Roles",
  photoUrl: "/images/rajendra.jpg",
  resumeUrl: "/resume",
  yearsLabel: "16 mos",
  socials: [
    {
      platform: "GitHub",
      url: "https://github.com/rajendra1446",
      label: "github.com/rajendra1446",
    },
    {
      platform: "Email",
      url: "mailto:rajendrasaidpur8052@gmail.com",
      label: "rajendrasaidpur8052@gmail.com",
    },
    {
      platform: "Phone",
      url: "tel:+916306761446",
      label: "+91 630-676-1446",
    },
  ],
  highlights: [
    { label: "Industry Experience", value: "16 Months" },
    { label: "Core Stack", value: "MERN + Next.js" },
    { label: "Current Degree", value: "B.Tech CSE (DS), 3rd Yr" },
    { label: "Featured Recognition", value: "AI Summit Presenter" },
  ],
};

export const seedExperiences = [
  {
    company: "Technobren Infotech Pvt. Ltd.",
    role: "React Developer",
    employmentType: "Full-time",
    location: "India",
    startDate: "July 2025",
    endDate: "April 2026",
    duration: "10 months",
    highlights: [
      "Built scalable and responsive web applications using React.js and Next.js.",
      "Developed reusable UI components, integrated REST APIs, and optimized application performance.",
      "Collaborated with backend teams and implemented frontend best practices for production-level applications.",
    ],
    techStack: ["React.js", "Next.js", "REST APIs", "Tailwind CSS", "Component Architecture"],
    order: 1,
  },
  {
    company: "Techpile Technology Pvt. Ltd., Lucknow",
    role: "Intern – MERN Stack",
    employmentType: "Internship",
    location: "Lucknow, Uttar Pradesh",
    startDate: "Jan 2025",
    endDate: "Jun 2025",
    duration: "6 months",
    highlights: [
      "Completed a 6-month hands-on internship focused on full-stack web development using MongoDB, Express.js, React.js, Next.js, TypeScript, and Node.js.",
      "Built and deployed real-world projects including e-commerce and management systems with authentication and REST APIs.",
      "Gained practical experience in debugging, API integration, and scalable application development.",
    ],
    techStack: ["MongoDB", "Express.js", "React.js", "Next.js", "TypeScript", "Node.js"],
    order: 2,
  },
];

export const seedProjects = [
  {
    title: "SchoolExl",
    slug: "schoolexl",
    subtitle: "Smart School Management System",
    category: "Full Stack",
    status: "Live",
    featured: true,
    badge: "Presented at AI Summit",
    summary:
      "Production-level school management platform engineered with multi-role access control for Super Admins, Teachers, and Students — streamlining attendance, academic workflows, and mentor-student collaboration.",
    highlights: [
      "Designed a scalable architecture to manage attendance, academic workflows, and mentor-student interactions.",
      "Built dynamic role-based dashboards and optimized frontend performance using Next.js with SEO best practices.",
      "Presented the project at an AI Summit, demonstrating real-world implementation, usability, and scalability.",
    ],
    architectureNotes: [
      "Three-tier role matrix: Super Admin, Teacher, and Student portals with scoped views and workflow boundaries.",
      "Server-rendered landing and SEO-critical routes paired with responsive client-side dashboard modules in Next.js.",
      "Modular REST API integration pattern designed for high-frequency attendance and academic record updates.",
    ],
    techStack: ["Next.js", "React.js", "Tailwind CSS", "REST APIs", "RBAC", "SEO"],
    liveUrl: "",
    repoUrl: "https://github.com/rajendra1446",
    year: "2025",
    order: 1,
  },
  {
    title: "E-Commerce Platform",
    slug: "ecommerce-platform",
    subtitle: "Full-Stack MERN Commerce System",
    category: "Full Stack",
    status: "Completed",
    featured: true,
    badge: "JWT Auth & Orders",
    summary:
      "Scalable full-stack e-commerce web application featuring user authentication, searchable product catalog, persistent shopping cart, and end-to-end order management backed by Node.js and MongoDB.",
    highlights: [
      "Built RESTful APIs using Node.js, Express.js, and MongoDB for efficient product, cart, and order management.",
      "Implemented JWT-based authentication and protected routes for secure user and checkout access.",
      "Designed a responsive and optimized frontend following React.js component best practices.",
    ],
    architectureNotes: [
      "Stateless JWT authentication middleware guarding cart, checkout, and order-history endpoints.",
      "Normalized Mongoose schemas separating products, users, and orders with server-side validation.",
      "Clean separation between API service layer and stateful React UI components for predictable debugging.",
    ],
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT Authentication", "REST APIs"],
    liveUrl: "",
    repoUrl: "https://github.com/rajendra1446",
    year: "2025",
    order: 2,
  },
  {
    title: "Real Estate Management System",
    slug: "real-estate-management-system",
    subtitle: "Property Listing & RBAC Platform",
    category: "Full Stack",
    status: "Completed",
    featured: true,
    badge: "Role-Based Access",
    summary:
      "Full-stack real estate management platform for listing, updating, searching, and managing property inventories with dedicated administrative and user operations.",
    highlights: [
      "Integrated a responsive React.js frontend with backend REST APIs for smooth property discovery and management.",
      "Implemented role-based access control (RBAC) for secure admin and standard user operations.",
      "Supported full CRUD lifecycle for property listings with structured filtering and search.",
    ],
    architectureNotes: [
      "Permission-gated admin mutation routes ensuring only authorized accounts can create, update, or remove listings.",
      "Filter-friendly MongoDB query layer powering property search by status, location, and attributes.",
      "Reusable form and card primitives in React.js keeping create/edit workflows consistent across viewports.",
    ],
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "RBAC", "REST APIs"],
    liveUrl: "",
    repoUrl: "https://github.com/rajendra1446",
    year: "2025",
    order: 3,
  },
];

export const seedEducation = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    field: "Data Science",
    institution: "G.C.R.G. Group of Institutions",
    boardOrUniversity: "Lucknow, Uttar Pradesh",
    location: "Lucknow, Uttar Pradesh",
    startYear: "3rd Year",
    endYear: "Present",
    scoreLabel: "Currently Pursuing",
    status: "Pursuing",
    details: [
      "Specializing in Data Science alongside core Computer Science foundations.",
      "Combining Python and SQL analytical coursework with production MERN & Next.js engineering.",
    ],
    order: 1,
  },
  {
    degree: "Diploma in Engineering",
    field: "Computer Science",
    institution: "Board of Technical Education, Uttar Pradesh (BTEUP)",
    boardOrUniversity: "BTEUP",
    location: "Gorakhpur, Uttar Pradesh",
    startYear: "2022",
    endYear: "2025",
    scoreLabel: "77%",
    status: "Completed",
    details: [
      "Built strong fundamentals in programming (C, Python, JavaScript), databases, and web technologies.",
    ],
    order: 2,
  },
  {
    degree: "High School",
    field: "Science Stream",
    institution: "Uttar Pradesh Board",
    boardOrUniversity: "UP Board",
    location: "Uttar Pradesh",
    startYear: "2020",
    endYear: "2022",
    scoreLabel: "82%",
    status: "Completed",
    details: ["Focused on Science and Mathematics foundations."],
    order: 3,
  },
];

export const seedSkills = [
  {
    category: "Programming Languages",
    items: [
      { name: "JavaScript", level: "Core" },
      { name: "TypeScript", level: "Proficient" },
      { name: "Python", level: "Proficient" },
      { name: "C", level: "Working" },
    ],
    order: 1,
  },
  {
    category: "Frontend Development",
    items: [
      { name: "React.js", level: "Core" },
      { name: "Next.js", level: "Core" },
      { name: "Tailwind CSS", level: "Core" },
      { name: "Shadcn UI", level: "Proficient" },
      { name: "MUI", level: "Proficient" },
    ],
    order: 2,
  },
  {
    category: "Backend Development",
    items: [
      { name: "Node.js", level: "Core" },
      { name: "Express.js", level: "Core" },
      { name: "REST APIs", level: "Core" },
      { name: "JWT Authentication", level: "Proficient" },
    ],
    order: 3,
  },
  {
    category: "Database & Data",
    items: [
      { name: "MongoDB", level: "Core" },
      { name: "Mongoose ODM", level: "Proficient" },
      { name: "SQL", level: "Proficient" },
    ],
    order: 4,
  },
  {
    category: "Tools & Engineering",
    items: [
      { name: "Git", level: "Core" },
      { name: "GitHub", level: "Core" },
      { name: "RBAC Architecture", level: "Proficient" },
      { name: "Performance & SEO", level: "Proficient" },
    ],
    order: 5,
  },
];
