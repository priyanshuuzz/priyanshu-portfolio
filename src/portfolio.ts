export const profile = {
  name: "Priyanshu Ojha",
  role: "AI & Full-Stack Developer",
  location: "Faridabad, India",
  email: "priyanshuojha09@gmail.com",
  github: "https://github.com/priyanshuuzz",
  linkedin: "https://www.linkedin.com/in/priyanshuz/",
  bio: "I’m a computer science engineering student in Faridabad, India. I build web apps and machine learning tools, from multiplayer word games to image captioning models.",
};

export const projects = [
  {
    slug: "agrishield",
    title: "AgriShield",
    category: "Climate simulation",
    summary: "A crop simulator that shows how rainfall, heat and a late monsoon can change the outlook for a farm.",
    stack: ["React", "TypeScript", "Vite"],
    question: "What if the monsoon arrives late?",
    context: "A farmer comparing crops needs to see how the same field might fare in different weather. AgriShield lets you change the conditions and compare the results.",
    solution: "The simulator combines three signals into a risk score. Rainfall deficit accounts for 40%, heat stress for 30% and a delayed monsoon for 30%.",
    detail: "A separate calculation estimates yield using soil compatibility, rainfall and temperature. The ranking then penalizes crops that are less resilient to the simulated conditions. These are model estimates for comparing scenarios.",
  },
  {
    slug: "wordblitz",
    title: "WordBlitz",
    category: "Multiplayer game",
    summary: "A real-time word game where the last letter of one word starts the next.",
    stack: ["React", "TypeScript", "Socket.IO", "Firebase"],
    question: "How do players stay in sync?",
    context: "Two players share a word chain and race the clock. If one player submits “orbit”, the next player has to find a word that starts with T before time runs out.",
    solution: "The server pairs players, checks each word and controls the turn timer. Socket.IO sends the result to both browsers, so both players see the same chain and know whose turn comes next.",
    detail: "If someone disconnects during a game, the server gives them ten seconds to reconnect before eliminating them.",
  },
  {
    slug: "synapse",
    title: "Synapse",
    category: "Developer tools",
    summary: "A workspace where coding agents can share project decisions and developers can search the history.",
    stack: ["TypeScript", "React", "Electron", "Node.js"],
    question: "How can a new agent pick up an old decision?",
    context: "When work moves between coding sessions, a decision can get buried in a long conversation. Synapse gives each project its own searchable record.",
    solution: "A memory service stores records with tags and a project ID. The explorer lets developers search the records, filter by type and see which decisions are outdated.",
    detail: "The same React interface works in two environments. In Electron it sends a message to the desktop process. In the browser it calls an HTTP endpoint for the selected project.",
  },
  {
    slug: "netra-platform",
    title: "NETRA",
    category: "Data visualization",
    summary: "An investigation dashboard that connects people, places and events across simulated cases.",
    stack: ["React", "TypeScript", "Leaflet", "Recharts"],
    question: "What can you learn from a simulated case?",
    context: "A timeline can tell you when something happened. It takes a different view to see whether two people visited the same location or shared a contact. NETRA brings those views together in one prototype.",
    solution: "The dashboard plots locations with Leaflet, arranges events in time and draws connections between people in a network graph. Each view gives a different way to explore the case.",
    detail: "NETRA uses simulated case data. It’s a prototype for exploring how an interface can support an investigation.",
  },
  {
    slug: "image-captioning",
    title: "Image Captioning",
    category: "Machine learning",
    summary: "A web app that turns an uploaded photograph into a short written description.",
    stack: ["Python", "TensorFlow", "Keras", "Flask"],
    question: "How does a photo become a sentence?",
    context: "Picking out objects in a photo is only part of writing a caption. The model also has to choose a sequence of words that makes sense together.",
    solution: "A Flask app accepts the image. Xception extracts visual features, then an LSTM decoder combines those features with the words it has already generated to predict the next word.",
    detail: "Beam search keeps several possible sentences in play at each step. That gives the model a chance to choose a stronger caption even if it starts with a less likely word.",
  },
  {
    slug: "civicconnect",
    title: "CivicConnect",
    category: "Civic technology",
    summary: "A map for reporting neighborhood issues and following each ticket through resolution.",
    stack: ["React", "JavaScript", "Firebase"],
    question: "What happens after a resident files a report?",
    context: "A resident who flags a problem on their street needs a way to check on it later. Staff working through reports need a broader view of the tickets they’re responsible for.",
    solution: "Residents can attach a photo and pinpoint the issue with GPS or a map pin. Staff use a separate dashboard to review reports and update progress. Residents can follow the ticket from submission to resolution.",
    detail: "The React views share a Firebase backend, so the resident can follow changes to the same ticket staff are working on.",
  },
];

export type Project = (typeof projects)[number];
export const repo = (project: Project) => profile.github + "/" + project.slug;
export const projectPath = (project: Project) => "/projects/" + project.slug + "/";

export const skills = [
  ["Machine learning", "Python", "TensorFlow", "Keras", "Computer vision"],
  ["Web development", "TypeScript", "React", "JavaScript", "Node.js"],
  ["Data & automation", "Flask", "Firebase", "SQLite", "Socket.IO", "APIs"],
];

export const milestones = [
  ["Techno-cultural fest", "I led the student organizing team as festival coordinator."],
  ["Hackathons", "I build working prototypes with teammates under a deadline."],
  ["IoT workshop", "I explored how to connect hardware and software."],
  ["Independent study", "I study machine learning and put it to work in projects like Image Captioning."],
];

export const questions = [
  ["What kind of work are you looking for?", "I’m open to internships in machine learning and full-stack development, as well as hackathons and collaborations on AI projects."],
  ["What are you exploring next?", "I’m interested in AI agents that automate recurring tasks and tools that make public data easier to understand. CivicConnect is one example of my interest in civic technology."],
  ["Where can I see your code?", "Each project on this site links to its public GitHub repository. You can browse my other work on GitHub under @priyanshuuzz."],
  ["How can I contact you?", "Email me at " + profile.email + " with a short description of the project or internship. You can also reach me on LinkedIn."],
];

export const origin = (import.meta.env.VITE_SITE_URL || "https://priyanshu-ojha.netlify.app").replace(/\/+$/, "");

export function getPage(pathname: string) {
  const path = (pathname.replace(/\/+$/, "") || "") + "/";
  const project = projects.find(item => projectPath(item) === path);
  const home = path === "/";
  const resume = path === "/resume/";
  const missing = !home && !resume && !project;
  const title = home ? "Priyanshu Ojha | AI & Full-Stack Developer" :
    resume ? "Résumé | Priyanshu Ojha, AI & Full-Stack Developer" :
    project ? project.title + " · " + project.category + " | Priyanshu Ojha" : "Page not found | Priyanshu Ojha";
  const description = home ? "Priyanshu Ojha is a computer science engineering student in Faridabad, India. Explore his AI and full-stack projects, source code and internship availability." :
    resume ? "Priyanshu Ojha’s résumé, including technical skills, public GitHub projects, student leadership and contact details." :
    project ? project.summary + " See how Priyanshu Ojha built it with " + project.stack.slice(0,-1).join(", ") + " and " + project.stack.at(-1) + "." :
    "Return to Priyanshu Ojha’s developer portfolio.";
  return { path, url: origin + path, title, description, project, home, resume, missing };
}
