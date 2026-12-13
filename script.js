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

function createProjectCard(project) {
  const article = document.createElement("article");
  article.className = "project-card glass";

  const top = document.createElement("div");
  top.className = "project-top";
  const symbol = document.createElement("span");
  symbol.className = "project-symbol";
  symbol.textContent = project.symbol || "✳";
  const link = document.createElement("a");
  link.className = "project-link";
  link.href = project.url || "#contact";
  link.textContent = "↗";
  link.setAttribute("aria-label", `Open ${project.title}`);
  if (project.url && project.url !== "#contact") {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  top.append(symbol, link);

  const title = document.createElement("h3");
  title.textContent = project.title;
  const description = document.createElement("p");
  description.textContent = project.description;

  const tags = document.createElement("div");
  tags.className = "tags";
  (Array.isArray(project.tags) ? project.tags : []).forEach((tag) => {
    const item = document.createElement("span");
    item.textContent = tag;
    tags.append(item);
  });

  article.append(top, title, description, tags);
  return article;
}

async function loadProjects() {
  if (!grid || !count) return;
  try {
    const response = await fetch("/api/projects", {
      method: "GET",
      headers: { "Accept": "application/json" }
    });
    if (!response.ok) throw new Error(`Projects API returned ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.projects) || data.projects.length === 0) {
      throw new Error("No project data returned");
    }
    grid.replaceChildren(...data.projects.map(createProjectCard));
    count.textContent = `${data.projects.length} FEATURED PROJECTS`;
  } catch (error) {
    console.warn("Could not load projects; showing local fallback.", error);
    const fallback = [
      { title: "Student Performance Analyzer", description: "A data analysis project concept for exploring student results, summary statistics, and trends.", tags: ["Python", "Pandas", "Data Analysis"], symbol: "▥" },
      { title: "AI Research Assistant", description: "An AI/ML project concept focused on making information easier to search, organize, and understand.", tags: ["Python", "NLP", "AI/ML"], symbol: "✧" },
      { title: "Developer Productivity Hub", description: "A responsive productivity dashboard concept combining tasks, notes, and useful daily tools.", tags: ["JavaScript", "REST API", "Frontend"], symbol: "⌘" }
    ];
    grid.replaceChildren(...fallback.map(createProjectCard));
    count.textContent = "FEATURED PROJECTS";
  }
}

loadProjects();
