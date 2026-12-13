const EMAIL = "biswalanuj2006@gmail.com"; // Replace with your Gmail address.
const PHONE_DISPLAY = "+91 80939 50399"; // Replace with your phone number.
const PHONE_LINK = "+918093950399"; // Replace with country code and digits, e.g. +919876543210.

const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const emailLink = document.querySelector(".contact-link[href^='https://mail.google.com']");
const phoneLink = document.querySelector(".contact-link[href^='tel:']");
const emailText = document.querySelector("#emailText");
const phoneText = document.querySelector("#phoneText");

if (emailLink && emailText) {
  emailText.textContent = EMAIL;
  emailLink.href = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(EMAIL)}`;
}
if (phoneLink && phoneText) {
  phoneText.textContent = PHONE_DISPLAY;
  phoneLink.href = `tel:${PHONE_LINK}`;
}

const grid = document.querySelector("#projectsGrid");
const count = document.querySelector("#projectCount");

// Project cards are stored locally so they appear even when the API is unavailable.
const projects = [
  { title: "AI Lyrics Poetry Generator", category: "AI / CREATIVE", description: "A creative AI project exploring poetry and lyric generation from prompts.", tags: ["AI", "Python", "Text Generation"], symbol: "✧" },
  { title: "Cat vs Dog Classifier", category: "COMPUTER VISION", description: "An image-classification project for distinguishing cat and dog images.", tags: ["Machine Learning", "Computer Vision", "Python"], symbol: "◈" },
  { title: "College Project", category: "ACADEMIC", description: "An academic project from the developer's project collection.", tags: ["Academic Project"], symbol: "▤" },
  { title: "College Project Prototype", category: "ACADEMIC", description: "An early prototype developed as part of college project work.", tags: ["Prototype", "Development"], symbol: "⌘" },
  { title: "Emotional Awareness & Mental Health Companion", category: "AI / WELLBEING", description: "A digital companion concept focused on emotional awareness and supportive wellbeing interactions.", tags: ["Python", "AI", "Wellbeing"], symbol: "♡" },
  { title: "Hospital Management System", category: "APPLICATION", description: "A software project focused on organizing common hospital-management workflows.", tags: ["Software Development", "Management System"], symbol: "✚" },
  { title: "A* Algorithm Visualization", category: "ALGORITHMS", description: "A visualization project for exploring A* pathfinding and route search.", tags: ["Python", "Algorithms", "Visualization"], symbol: "⌁" },
  { title: "Jarvis Desktop Voice Assistant", category: "AUTOMATION", description: "A desktop voice-assistant project built around voice-driven interaction and desktop tasks.", tags: ["Python", "Automation", "Voice"], symbol: "◉" },
  { title: "Landmark Detection System", category: "COMPUTER VISION", description: "A computer-vision project focused on detecting or identifying landmarks in images.", tags: ["Computer Vision", "Python"], symbol: "⌖" },
  { title: "Marks Prediction System", category: "MACHINE LEARNING", description: "A prediction project exploring relationships between input features and student marks.", tags: ["Machine Learning", "Prediction", "Python"], symbol: "▥" },
  { title: "Object Detection System", category: "COMPUTER VISION", description: "A computer-vision project focused on locating and identifying objects in visual input.", tags: ["Computer Vision", "Object Detection"], symbol: "▣" },
  { title: "OpenCV Experiments", category: "COMPUTER VISION", description: "A collection of image-processing and computer-vision experiments using OpenCV.", tags: ["Python", "OpenCV", "Image Processing"], symbol: "◫" },
  { title: "Portfolio Website", category: "WEB DEVELOPMENT", description: "A responsive personal portfolio presenting projects, skills, certificates, and contact information.", tags: ["HTML", "CSS", "JavaScript", "Vercel"], symbol: "⌘" },
  { title: "RareSynth", category: "EXPERIMENTAL", description: "A project from the developer's project collection; further details can be added when documented.", tags: ["Project"], symbol: "✳" },
  { title: "Real Estate Prediction System", category: "MACHINE LEARNING", description: "A machine-learning project focused on estimating real-estate values from property-related inputs.", tags: ["Machine Learning", "Prediction", "Python"], symbol: "⌂" },
  { title: "Student Performance Analyzer", category: "DATA ANALYSIS", description: "A data-analysis project for examining student performance and summarizing academic data.", tags: ["Python", "Pandas", "Data Analysis"], symbol: "▥" },
  { title: "Weapon Detection System", category: "COMPUTER VISION", description: "A computer-vision demonstration exploring detection of weapon-like objects in visual input.", tags: ["Computer Vision", "Object Detection"], symbol: "◎" }
];

function createProjectCard(project) {
  const article = document.createElement("article");
  article.className = "project-card glass";
  const top = document.createElement("div");
  top.className = "project-top";
  const symbol = document.createElement("span");
  symbol.className = "project-symbol";
  symbol.textContent = project.symbol || "✳";
  const mark = document.createElement("span");
  mark.className = "project-symbol project-card-mark";
  mark.textContent = "↗";
  top.append(symbol, mark);
  const category = document.createElement("div");
  category.className = "project-category";
  category.textContent = project.category || "PROJECT";
  const title = document.createElement("h3");
  title.textContent = project.title;
  const description = document.createElement("p");
  description.textContent = project.description;
  const tags = document.createElement("div");
  tags.className = "tags";
  (project.tags || []).forEach((tag) => {
    const item = document.createElement("span");
    item.textContent = tag;
    tags.append(item);
  });
  article.append(top, category, title, description, tags);
  return article;
}

if (grid && count) {
  grid.replaceChildren(...projects.map(createProjectCard));
  count.textContent = `${projects.length} PROJECTS`;
}
