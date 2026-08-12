export const profile = {
  name: "John Doe",
  role: "Computer Science Engineering Student",
  tagline: "Full-Stack Developer",
  location: "San Francisco, CA",
  summary:
    "Final-year Computer Science Engineering student passionate about building scalable web applications and solving real-world problems with clean, efficient code. Actively seeking software engineering internships and new-grad opportunities.",
  email: "john.doe@example.com",
  github: "https://github.com/johndoe",
  linkedin: "https://linkedin.com/in/johndoe",
  resume: "/resume.pdf",
}

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
]

export const stats = [
  { value: "10+", label: "Projects Built" },
  { value: "500+", label: "Hours Coding" },
  { value: "3.8", label: "GPA / 4.0" },
]

export const highlights = [
  "Building end-to-end web applications with modern frameworks",
  "Strong foundation in data structures, algorithms, and system design",
  "Experience collaborating in agile teams using Git and CI/CD",
  "Comfortable across the stack — from UI to database design",
]

export type SkillCategory = {
  title: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Java", "C++", "SQL"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Redux"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "FastAPI", "REST APIs", "GraphQL"],
  },
  {
    title: "Tools & Cloud",
    skills: ["Git", "Docker", "PostgreSQL", "MongoDB", "AWS", "Linux"],
  },
]

export type Project = {
  title: string
  description: string
  tech: string[]
  github: string
  demo: string
}

export const projects: Project[] = [
  {
    title: "TaskFlow — Team Project Manager",
    description:
      "A full-stack project management tool with real-time collaboration, drag-and-drop boards, and role-based access control. Handles thousands of tasks with optimistic UI updates.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "WebSocket"],
    github: "https://github.com/johndoe/taskflow",
    demo: "https://taskflow-demo.example.com",
  },
  {
    title: "DevConnect — Developer Social Network",
    description:
      "A social platform where developers share projects and get feedback. Features authentication, image uploads, and a personalized activity feed powered by a recommendation engine.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/johndoe/devconnect",
    demo: "https://devconnect-demo.example.com",
  },
  {
    title: "PriceWise — Price Tracker",
    description:
      "An e-commerce price tracking app that scrapes product data on a schedule and notifies users via email when prices drop below their target threshold.",
    tech: ["Python", "FastAPI", "React", "Celery", "Redis"],
    github: "https://github.com/johndoe/pricewise",
    demo: "https://pricewise-demo.example.com",
  },
  {
    title: "AlgoViz — Algorithm Visualizer",
    description:
      "An interactive tool that animates sorting and pathfinding algorithms step by step, helping students understand time complexity through visual playback controls.",
    tech: ["React", "TypeScript", "Canvas API", "Vite"],
    github: "https://github.com/johndoe/algoviz",
    demo: "https://algoviz-demo.example.com",
  },
]

export type Education = {
  institution: string
  degree: string
  period: string
  details: string
  highlights: string[]
}

export const education: Education[] = [
  {
    institution: "State University of Technology",
    degree: "B.E. in Computer Science Engineering",
    period: "2022 — 2026",
    details: "GPA: 3.8 / 4.0",
    highlights: [
      "Relevant coursework: Data Structures, Operating Systems, DBMS, Computer Networks, Machine Learning",
      "Vice President of the Coding Club, organized 5+ hackathons",
      "Dean's List for academic excellence (3 consecutive semesters)",
    ],
  },
  {
    institution: "Springfield Senior Secondary School",
    degree: "Higher Secondary — Science (PCM + Computer Science)",
    period: "2020 — 2022",
    details: "Percentage: 94%",
    highlights: [
      "School topper in Computer Science",
      "Led the school's first competitive programming team",
    ],
  },
]
