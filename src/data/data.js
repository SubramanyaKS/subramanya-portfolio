import { links, skillImage } from "../utils/constant";
import { Mail, X, Linkedin, Github, Youtube, Facebook, Instagram } from "lucide-react";

export const projectsdata = [
  {
    id: 1,
    title: "Arivu AI",
    subtitle: "Offline Mobile AI Assistant",
    description: "An offline-first mobile AI assistant powered by on-device GGUF inference via embedded llama.cpp. Features full-duplex voice interaction (STT/TTS), local SQLite chat storage, and offline function calling for native device tools (alarms, battery diagnostics, reminders, and flashlight).",
    image: "/images/ai.jpg",
    techStack: ["Flutter", "Dart", "llama.cpp", "SQLite", "Riverpod"],
    categories: ["ai", "mobile"],
    githubLink: "https://github.com/SubramanyaKS/ArivuAI",
    websiteLink: null,
    downloadLink: null,
  },
  {
    id: 2,
    title: "PhrasePic",
    subtitle: "Generative AI Image Generation Platform",
    description: "Application that generates images based on natural language prompts. Developed with Next.js, React, and Stability AI's Stable Diffusion model API hosted on Hugging Face.",
    image: "/images/phrasepics.png",
    techStack: ["Next.js", "React", "Generative AI", "Hugging Face"],
    categories: ["ai", "web"],
    githubLink: "https://github.com/SubramanyaKS/PhrasePic",
    websiteLink: null,
    downloadLink: null,
  },
  {
    id: 3,
    title: "Gemini SQL Interface",
    subtitle: "AI-Powered SQL Interface",
    description: "A compact, production-minded Streamlit application that converts natural-language questions into SQL using Google's Gemini API and executes safe, read-mostly queries against a relational database.",
    image: "/images/text-sql.png",
    techStack: ["Python", "Streamlit", "SQL", "Gemini AI"],
    categories: ["ai", "web"],
    githubLink: "https://github.com/SubramanyaKS/gemini-sql-interface",
    websiteLink: null,
    downloadLink: null,
  },
  {
    id: 4,
    title: "PhraseBot",
    subtitle: "Flutter-Based AI Chatbot",
    description: "PhraseBot is a Flutter-based AI chatbot that provides real-time conversations using Google's Gemini API. It also features user authentication with Supabase for a secure and personalized experience.",
    image: "/images/phrasebot.png",
    techStack: ["Flutter", "Dart", "Supabase", "Gemini AI"],
    categories: ["ai", "mobile"],
    githubLink: "https://github.com/SubramanyaKS/phrasebot",
    websiteLink: null,
    downloadLink: null,
  },
  {
    id: 5,
    title: "Weather Application",
    subtitle: "Real-Time Weather Web App",
    description: "Responsive web application utilizing the OpenWeatherMap API to fetch live weather details, forecasts, and atmospheric conditions for global cities.",
    image: "/images/weather.jpg",
    techStack: ["React JS", "Bootstrap", "REST API"],
    categories: ["web"],
    githubLink: "https://github.com/SubramanyaKS/Weather-app/",
    websiteLink: "https://subramanyaks.github.io/Weather-app",
    downloadLink: null,
  },
  {
    id: 6,
    title: "TalkTranslo",
    subtitle: "Flutter-Based Translation App",
    description: "TalkTranslo is a comprehensive Flutter-based translator application that supports real-time text translation, voice translation, image text recognition and translation, and multi-language text-to-speech capabilities.",
    image: "/images/media.jpg",
    techStack: ["Flutter", "Dart", "Speech API", "Mobile Dev"],
    categories: ["mobile"],
    githubLink: "https://github.com/SubramanyaKS/talktranslo",
    websiteLink: null,
    downloadLink: null,
  },
];

export const programskills = [
  { id: 1, name: "C", image: skillImage.c },
  { id: 2, name: "Java", image: skillImage.java },
  { id: 3, name: "Python", image: skillImage.python },
  { id: 4, name: "Dart", image: skillImage.dart },
];

export const databaseskills = [
  { id: 1, name: "MySQL", image: skillImage.mysql },
  { id: 2, name: "MongoDB", image: skillImage.mongodb },
  { id: 3, name: "PostgreSQL", image: skillImage.postgres },
  { id: 4, name: "SQLite", image: skillImage.sqlite },
  { id: 5, name: "Supabase", image: skillImage.supabase },
];

export const webskills = [
  { id: 1, name: "HTML5", image: skillImage.html },
  { id: 2, name: "CSS3", image: skillImage.css },
  { id: 3, name: "JavaScript", image: skillImage.javascript },
  { id: 4, name: "React", image: skillImage.react },
  { id: 5, name: "Next.js", image: skillImage.nextjs },
  { id: 6, name: "Tailwind CSS", image: skillImage.tailwindcss },
];

export const ide = [
  { id: 1, name: "VS Code", image: skillImage.vscode },
  { id: 2, name: "Eclipse", image: skillImage.eclipse },
];

export const framework = [
  { id: 1, name: "Flutter", image: skillImage.flutter },
  { id: 2, name: "Node.js", image: skillImage.node },
  { id: 3, name: "Bootstrap", image: skillImage.bootstrap },
  { id: 4, name: "React Native", image: skillImage.reactnative },
  { id: 5, name: "Streamlit", image: skillImage.streamlit },
  { id: 6, name: "Flask", image: skillImage.flask },
  { id: 7, name: "Django", image: skillImage.django },
];

export const other = [
  { id: 1, name: "Git", image: skillImage.git },
  { id: 2, name: "Android", image: skillImage.android },
  { id: 3, name: "Postman", image: skillImage.postman },
];

export const aboutdetails = {
  name: "Subramanya KS",
  image: "/images/subbu.png",
  resumeLink: links.resumeLink,
  tagline: "Learner|Programmer|Developer",
  description: `A frontend developer based in Karnataka, India. I currently work at Infosys.
I’m passionate about continuously upgrading my skills and getting my hands dirty with new technologies. I strive to be better than the previous day by learning, experimenting, and applying new ideas to my work.
I’m always open to new ideas and enjoy collaborating, sharing knowledge, and learning from others—while helping them grow as well`,
};

export const experiencedata = [
  {
    id: 1,
    title: "Software Engineer",
    subtitle: "Infosys",
    period: "2022 - Present",
    type: "Full-Time",
    location: "Karnataka, India",
    description: "Contributing to enterprise frontend and web development, building scalable, responsive user interfaces using modern JavaScript and React ecosystem, and collaborating with cross-functional engineering teams.",
    techStack: ["React JS", "JavaScript", "HTML5/CSS3", "REST APIs", "Git"],
    image: "/images/infosys-logo.png",
    githubLink: null,
  },
  {
    id: 2,
    title: "Web Development Intern",
    subtitle: "Ekathva Innovations Pvt. Ltd.",
    period: "Aug 2021 - Sep 2021",
    type: "Internship",
    location: "Remote",
    description: "Developed a Django-based REST API for 'Ayucare Management'. Gained hands-on industry experience building structured backend services, database schema design, and API endpoint integration.",
    techStack: ["Django", "Python", "REST API", "Database Design"],
    image: "/images/ekatvaI.jpg",
    githubLink: "https://github.com/SubramanyaKS/AyuCareManagement/",
  },
  {
    id: 3,
    title: "Web Development & Design Intern",
    subtitle: "The Sparks Foundation",
    period: "Jun 2021 - Jul 2021",
    type: "Internship",
    location: "Remote",
    description: "Built the 'Basic Banking System' project demonstrating core banking transactions, account flow simulation, user balance updates, and responsive frontend design.",
    techStack: ["JavaScript", "HTML5", "CSS3", "Web Design"],
    image: "/images/Thesparks.jpg",
    githubLink: "https://github.com/SubramanyaKS/Task1-BasicBankingSystem/",
  },
];

export const socialIcon = [
  {
    id: 1,
    href: links.linkedinLink,
    className: "linkedin social",
    icon: Linkedin,
    iconClass: "fa-bounce",
    label: "linkedin",
  },
  {
    id: 2,
    href: links.githubLink,
    className: "github social",
    icon: Github,
    iconClass: "fa-flip",
    label: "github",
  },
  {
    id: 3,
    href: links.youtubeLink,
    className: "youtube social",
    icon: Youtube,
    iconClass: "fa-beat",
    label: "youtube",
  },
  {
    id: 4,
    href: links.twitterLink,
    className: "twitter social",
    icon: X,
    iconClass: "fa-shake",
    label: "twitter",
  },
  {
    id: 5,
    href: links.facebookLink,
    className: "facebook social",
    icon: Facebook,
    iconClass: "fa-fade",
    label: "facebook",
  },
  {
    id: 6,
    href: links.instagramLink,
    className: "instagram social",
    icon: Instagram,
    iconClass: "fa-spin",
    label: "instagram",
  },
  {
    id: 7,
    href: links.gmailLink,
    className: "gmail social",
    icon: Mail,
    iconClass: "fa-beat-fade",
    label: "gmail",
  },
];

export const headerdata = {
  image: "/images/avatar.png",
  name: "SUBRAMANYA K S",
  typedarr: [
    "Software Engineer",
    "Flutter & AI Developer",
    "Full-Stack Engineer",
    "MERN Stack Developer",
    "Open Source Contributor",
  ],
};

export const educationdata = [
  {
    id: 1,
    college: "JNN College of Engineering",
    university: "Visvesvaraya Technological University (VTU)",
    course: "Bachelor of Engineering (B.E.)",
    specification: "Information Science and Engineering",
    year: "2018 - 2022",
    status: "Graduated",
  },
  {
    id: 2,
    college: "Vikasa Composite P.U. College, Shivamogga",
    university: "Department of Pre-University Education",
    course: "Pre-University / 12th Standard",
    specification: "PCMB / Science",
    year: "2016 - 2018",
    status: "Completed",
  },
  {
    id: 3,
    college: "Sri Ramakrishna Vidyanikethana, Shivamogga",
    university: "Karnataka Secondary Education Examination Board (KSEEB)",
    course: "Secondary School Leaving Certificate (SSLC / 10th)",
    specification: "General High School Studies",
    year: "2015 - 2016",
    status: "Completed",
  },
];

export const certificationsdata = [
  {
    id: 1,
    title: "Claude Certified Architect – Foundations",
    code: "CCAR-F",
    issuer: "Anthropic",
    date: "Dec 17, 2026",
    validity: "Expires Dec 17, 2027",
    summary:
      "Validates practical architecture for production LLM systems, agentic orchestration, Model Context Protocol (MCP), and Claude Code workflows.",
    credentialUrl: "https://www.credly.com/badges/d60d3ef9-6d58-4b12-9335-71ba03d09fb0",
  },
  {
    id: 2,
    title: "Microsoft Certified: Azure AI Fundamentals",
    code: "AI-901",
    issuer: "Microsoft",
    date: "Sep 25, 2026",
    validity: "No Expiration",
    summary:
      "Covers core AI and machine learning workloads, generative AI solutions, Microsoft Foundry, and Azure AI services.",
    credentialUrl: "https://learn.microsoft.com/en-us/users/subramanyaks-5649/credentials/6ded10b57adf6251",
  },
  {
    id: 3,
    title: "Generative AI Leader",
    code: "GAIL",
    issuer: "Google Cloud",
    date: "Oct 11, 2025",
    validity: "Expires Oct 11, 2028",
    summary:
      "Demonstrates foundational expertise in enterprise Generative AI strategy, Google Cloud AI solutions, and responsible AI practices.",
    credentialUrl: "https://www.credly.com/badges/df211e51-e8a4-46b2-9057-f502a7541ab5",
  },
];
