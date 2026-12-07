// ====== EDIT YOUR DETAILS HERE ======
export const site = {
  name: "Nitesh Kumawat",
  handle: "Nitesh Kumawat",
  currently: "end-to-end product engineering",
  photo: "/profile.jpg", // set to "" to hide the portrait
  headerParts: ["IIT Dharwad", "2026"], // shown after the name in the top bar, separated by dots
  role: "Full Stack Developer",
  company: "Khushi Baby",
  roles: ["Full Stack Developer", "Ruby on Rails Engineer", "React + TypeScript", "System Design Nerd"],
  tagline: "I build full stack web apps with Ruby on Rails and React.",
  intro:
    "I started at Khushi Baby as an intern and moved into a full-time role. I like building products end to end, from the database to the interface.",
  // Contact API (the server/ folder). Set PUBLIC_CONTACT_API in .env, e.g. http://localhost:8787/api/contact
  formEndpoint: import.meta.env.PUBLIC_CONTACT_API || "",
  email: "niteshkumawat6070@gmail.com",
  resume: "#",
  socials: [
    { label: "GitHub", href: "https://github.com/your-username" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nitesh-kumawat-dev" },

  ],

  skills: {
    Frontend: ["React.js", "TypeScript", "Redux Toolkit (RTK)", "Stimulus", "TailwindCSS"],
    Backend: ["Ruby on Rails", "Node.js", "Express.js", "StimulusReflex", "Kafka", "Stripe"],
    DevOps: ["Docker", "Nginx"],
    Databases: ["SQL", "MongoDB", "DBMS"],
    Cloud: ["AWS (Solutions Architect)"],
    Other: ["DSA", "System Design", "Operating Systems"],
  },
  workStack: [
    "Ruby on Rails", "React", "TypeScript", "RTK", "Stimulus",
    "Reflex", "SQL", "Kafka", "Docker", "Nginx",
  ],

  // Personal projects (shown in the "Self Projects" section)
  projects: [
    {
      title: "FreshCart: Same-Day Grocery Delivery Platform",
      images: ["/projects/grocery-delivery.jpg", "/projects/grocery-delivery-admin.jpg"],
      description: "Full-stack grocery delivery platform with browsing, ordering and Stripe checkout, plus a seller dashboard to manage products, inventory and live order status.",
      stats: ["Role: Personal project", "Seller admin dashboard", "Stripe payments"],
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe", "TailwindCSS"],
    },
    {
      title: "LibraryHub: Smart Library Management System",
      images: ["/projects/library-management.jpg", "/projects/library-management-issue.jpg"],
      description: "Manages books, users and transactions with book issue/return, authentication and role-based access for students, librarians and administrators.",
      stats: ["300+ patrons", "500+ books", "+30% daily usage in testing"],
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "TailwindCSS"],
    },
  ],

  // Work experience. Each entry can list the projects built in that role.
  experience: [
    {
      title: "Full Stack Developer",
      org: "Khushi Baby",
      period: "Jul 2026 – Present",
      points: [
        "Built the User Lifecycle Console, Action Trail and the In-App Newsroom.",
      ],
      projects: [
        {
          title: "User Lifecycle Console: Create, Edit and Control Every User",
          description: "Manage how users are created, edited and controlled.",
                    tech: ["Ruby on Rails", "React", "TypeScript", "RTK", "SQL"],
        },
        {
          title: "Action Trail: Follow Every Task from Start to Finish",
          description: "Follow actions and their status from start to finish.",
                    tech: ["Ruby on Rails", "Stimulus", "Reflex", "SQL"],
        },
        {
          title: "In-App Newsroom: Publish and Read Updates in One Place",
          description: "A news feed section for publishing and reading updates.",
                    tech: ["Ruby on Rails", "React", "TypeScript", "SQL"],
        },
        {
          title: "Engagement Pulse: Visits, Retention and Reading Trends",
          description: "Dashboard of active users, visits, events and retention, with news reading trends.",
                    tech: ["React", "TypeScript", "SQL"],
        },
      ],
    },
    {
      title: "Full Stack Developer Intern",
      org: "Khushi Baby",
      period: "Feb 2026 – Jun 2026",
      points: [
        "Built the Access Audit Lens and API Traffic Insight.",
        "Converted the internship into a full-time role.",
      ],
      projects: [
        {
          title: "Access Audit Lens: See Who Can Access What",
          description: "Analyse user access and permissions.",
          stats: ["Role: Internship"],
          tech: ["Ruby on Rails", "SQL", "Stimulus"],
        },
        {
          title: "API Traffic Insight: Understand How Every API Is Used",
          description: "Analyse and understand API usage.",
          stats: ["Role: Internship"],
          tech: ["Ruby on Rails", "SQL", "TypeScript"],
        },
      ],
    },
  ],

  achievements: [
    {
      title: "AWS Solutions Architect",
      org: "Amazon Web Services",
      period: "2026",
      points: ["Completed the AWS Solutions Architect course."],
    },
  ],
};
