

const PORTFOLIO = {
  name: "Kazi Sajedul Mahbub Arpon",
  designation: "Full Stack Developer",
tagline:
  "Computer Science student building fast, responsive full-stack web apps with React, Next.js and Node.js.",
  photo: "assets/aurpon.jpg", 
  resume: "assets/resume.pdf", 

  socials: [
    { name: "GitHub", short: "GH", url: "https://github.com/kaziaurpon" }, // TODO: your profile URL
    { name: "LinkedIn", short: "in", url: "https://www.linkedin.com/in/kazi-arpon" }, // TODO
    { name: "Facebook", short: "f", url: "https://www.facebook.com/KaziAurpon75" }, // TODO
    { name: "Twitter", short: "X", url: "https://x.com/kazi_aurpon" } // TODO
  ],

  about: {
    paragraphs: [ 
     
  "Hi, I'm Kazi Sajedul Mahbub Arpon, a Computer Science and Engineering student at Daffodil International University who loves turning ideas into fast, clean and useful web applications. My programming journey began with curiosity about how the websites we use every day actually work, and it has since grown into building full-stack projects with React, Next.js and Node.js. Along the way I created Bazar-Dor, a Bangla app that tracks daily bazaar prices, and FitLog, a workout planner, and I placed 7th in the AI DevFest 2026 Vibe Coding contest.",
  "Through my coursework in Computer Networks, Compiler Design, Database Management Systems and Software Engineering, I have learned how software works from the network layer up to the interface. I enjoy leading group projects, breaking big problems into small tasks, and helping the team ship something we are proud of.",
  "Outside of code, I enjoy experimenting with new AI tools, building small side projects, solving math problems, learning new languages (currently German), reading books, and playing cricket. I'm curious, always learning, and I like to keep things simple and well organized."
],
    
    facts: [
      { label: "Focus", value: "Web development" },
      { label: "Role in teams", value: "Project lead" },
      { label: "Currently", value: "Computer Science student" },
      { label: "Interests", value: "AI tools, Problem solving, Cricket" }
    ]
  },

  skills: [
  { title: "Frontend", items: [
    { name: "HTML5", level: 90 }, { name: "CSS3 / Responsive Design", level: 85 },
    { name: "JavaScript", level: 75 }, { name: "TypeScript", level: 60 },
    { name: "React", level: 70 }, { name: "Next.js", level: 65 }, { name: "Tailwind CSS", level: 80 } ] },
  { title: "Backend & Database", items: [
    { name: "Node.js", level: 55 }, { name: "Python", level: 60 },
    { name: "SQL / PostgreSQL", level: 65 }, { name: "REST APIs", level: 70 } ] },
  { title: "Tools", items: [
    { name: "Git & GitHub", level: 80 }, { name: "VS Code", level: 90 },
    { name: "Figma", level: 50 }, { name: "Vercel", level: 70 } ] }
],

  education: [
    {
  degree: "B.Sc. in Computer Science and Engineering",
  school: "Daffodil International University (DIU)",
  period: "2024 – Present",
  details:
    "CGPA: 3.64. Relevant coursework: Programming & Problem Solving, Data Structures and Algorithms, Object-Oriented Programming, Computer Networks, Compiler Design, Database Management Systems, Software Engineering, Operating Systems, Data Science."
},

    {
  degree: "Higher Secondary Certificate (HSC)",
  school: "Barachapa Union Adarsha Degree College",
  period: "2022",
  details: "Group: Science. GPA: 5.00"
}
  ],

  // Leave this array empty ([]) and the Experience section hides itself.
 experience: [
  {
    role: "Team Lead, University Group Projects",
    org: "Daffodil International University",
    period: "2024 – Present",
    points: [
      "Led teams to plan, divide and deliver course projects.",
      "Coordinated tasks and code reviews using Git and GitHub."
    ]
  },
  {
    role: "Organizer, DIU Math Olympiad",
    org: "Daffodil International University",
    period: "2025 – 2026",
    points: ["Part of the organizing team for the DIU Math Olympiad in 2025 and 2026."]
  },
  {
    role: "Volunteer, National Undergraduate Math Olympiad",
    org: "National Undergraduate Math Olympiad",
    period: "2025",
    points: ["Volunteered at the national-level competition."]
  }
],

  
  projects: [
  {
    id: "salonbook",
    name: "SalonBook",
    image: "assets/salonbook-preview.jpg",
    summary: "A salon discovery and appointment-booking platform with customer and admin workspaces.",
    stack: ["Next.js", "React", "TypeScript", "Express", "MongoDB", "Better Auth", "Stripe"],
    description:
      "SalonBook helps customers discover salon services, request appointments, manage bookings and pay for confirmed visits. Its protected customer and admin workspaces support appointment management, service catalogs, customer records, image uploads and payment tracking. The Next.js client uses Better Auth for sign-in, while a separate Express API manages salon data and verifies payment webhooks.",
    live: "https://salonbook-client-olive.vercel.app",
    github: "https://github.com/kaziaurpon/salonbook-client",
    serverGithub: "https://github.com/kaziaurpon/salonbook-server",
    api: "https://salonbook-server-slxb.onrender.com",
    challenges: [
      "Connecting the separate client and API while verifying authenticated requests with signed identity tokens.",
      "Keeping appointment payment status trustworthy by confirming Stripe Checkout through signed server webhooks."
    ],
    improvements: [
      "Add appointment reminders and clearer booking status notifications for customers and salon administrators.",
      "Expand service discovery with richer availability and location filters."
    ]
  },
  {
    id: "studiospace",
    name: "StudioSpace",
    image: "assets/studiospace-preview.jpg",
    summary: "A marketplace that connects creators with production-ready studios listed by independent hosts.",
    stack: ["React", "JavaScript", "Vite", "Express", "MongoDB", "JWT", "Cloudinary"],
    description:
      "StudioSpace helps filmmakers, photographers, podcasters, musicians and other creators find spaces for their next project. Visitors can search and filter listings, review studio details and request bookings. Hosts can manage listings and review reservations, while creators can track bookings, save studios to a wishlist, leave reviews and download booking receipts.",
    live: "https://studiospace-client-seven.vercel.app",
    github: "https://github.com/kaziaurpon/studiospace-client",
    serverGithub: "https://github.com/kaziaurpon/studiospace-server",
    challenges: [
      "Preventing overlapping reservations by validating confirmed time slots and serializing booking conflict checks.",
      "Securing host and creator workflows with role-aware API access and HTTP-only session cookies."
    ],
    improvements: [
      "Add calendar integration and booking reminders for creators and hosts.",
      "Expand listing discovery with map-based search and more detailed availability filters."
    ]
  },
  {
    id: "bazar-dor",
    name: "Bazar-Dor",
    image: "assets/bazar-dor.png",
    summary: "A Bangla web app that tracks the daily prices of everyday essentials in Bangladesh.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "DaisyUI", "Better Auth", "PostgreSQL"],
    description:
      "Bazar-Dor is a fully responsive Bangla web app that shows the daily prices of everyday essentials in Bangladesh. It reads live data from a public API, highlights which products got more expensive or cheaper today, lets you browse by category, and, after signing in, compare the price of a product across 12 different bazaars.",
    live: "https://bazar-dor-beryl-five.vercel.app",
    github: "https://github.com/kaziaurpon/Bazar-Dor",
    challenges: [
      "Relying on a public API that can be slow or unavailable, which I handled with fallback endpoints and short-term response caching.",
      "Setting up sign-in with email/password, Google and GitHub, and protecting the price comparison pages so only signed-in users can open them."
    ],
    improvements: [
      "Add price history charts so users can see how a product's price changes over weeks and months.",
      "Add price alerts and a Bangla/English language switch."
    ]
  }
],

  contact: {
    email: "kaziaurpon1@gmail.com", 
    phone: "+8801611158808", 
    whatsapp: "8801611158808", 
    location: "Dhaka, Bangladesh"
  }
};
