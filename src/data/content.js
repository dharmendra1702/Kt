// Central content store — edit here to update site copy without touching components.

export const profile = {
  name: "T Keerthana",
  initial: "T",
  roles: [
    "Web Developer",
    "Full Stack Developer",
    "Python Programmer",
    "Problem Solver",
  ],
  tagline:
    "Electronics & Communication Engineering graduate channeling a hardware mindset into full-stack software — building responsive, reliable web applications.",
  objective:
    "To begin my career in a growth-oriented organization where I can apply my technical skills, gain practical experience, and contribute to innovative projects while continuously enhancing my professional abilities.",
  location: "BTM Layout 2nd Stage, Bangalore",
  email: "keerthanat733@gmail.com",
  phone: "+91 8050901095",
  linkedin: "https://www.linkedin.com/in/keerthana-t-3aa37b25a/",
  github: "https://github.com/Keerthana-T-05",
  resumeFile: "/Keerthana_Resume.pdf",
};

export const strengths = [
  "Quick Learner",
  "Problem Solving",
  "Team Collaboration",
  "Adaptability",
  "Time Management",
  "Self-Motivated",
];

export const education = [
  {
    id: "edu-1",
    title: "B.E. — Electronics & Communication Engineering",
    org: "Sri Venkateshwara College of Engineering, Bangalore",
    period: "2021 — 2025",
    score: "80.3%",
  },
  {
    id: "edu-2",
    title: "Pre-University (PUC)",
    org: "Ballari Independent PU College, Bellari",
    period: "2019 — 2021",
    score: "82%",
  },
  {
    id: "edu-3",
    title: "SSLC",
    org: "St. Philomena's Composite PU College, Bellari",
    period: "2018 — 2019",
    score: "83%",
  },
];

export const skills = [
  { name: "HTML", level: 95, icon: "html" },
  { name: "CSS", level: 90, icon: "css" },
  { name: "JavaScript", level: 80, icon: "js" },
  { name: "Python", level: 85, icon: "python" },
  { name: "Java", level: 85, icon: "java" },
  { name: "SQL", level: 80, icon: "sql" },
  { name: "React", level: 75, icon: "react" },
  { name: "Git", level: 80, icon: "git" },
];

export const projects = [
  {
    id: "proj-atm",
    title: "ATM Simulator System",
    description:
      "A Java-based ATM management system handling secure login, balance checks, withdrawals, deposits and transaction history.",
    image: "atm-simulator",
    tags: ["Java", "OOP", "Console App"],
  },
  {
    id: "proj-quickbite",
    title: "Quickbite Food Website",
    description:
      "A responsive web application for a food delivery service, covering menu browsing, cart flow and order placement.",
    image: "quickbite-food",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "proj-iot",
    title: "IoT Based Vehicle Movement Counting",
    description:
      "An IoT-based traffic monitoring system that senses and counts vehicle movement in real time for traffic analytics.",
    image: "iot-vehicle",
    tags: ["IoT", "Sensors", "Embedded"],
  },
];

export const contactPins = [
  { id: "PIN.01", label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: "mail" },
  { id: "PIN.02", label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: "phone" },
  { id: "PIN.03", label: "LinkedIn", value: "View Profile", href: profile.linkedin, icon: "linkedin" },
  { id: "PIN.04", label: "GitHub", value: "View Repositories", href: profile.github, icon: "github" },
  { id: "PIN.05", label: "Location", value: profile.location, href: null, icon: "pin" },
];
