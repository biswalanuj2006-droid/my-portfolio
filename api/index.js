const projects = [
  {
    title: "Student Performance Analyzer",
    description: "A data analysis project concept for exploring student results, summary statistics, and trends with a clean workflow.",
    tags: ["Python", "Pandas", "Data Analysis"],
    symbol: "▥",
    url: "#contact"
  },
  {
    title: "AI Research Assistant",
    description: "An AI/ML project concept focused on making information easier to search, organize, and understand.",
    tags: ["Python", "NLP", "AI/ML"],
    symbol: "✧",
    url: "#contact"
  },
  {
    title: "Developer Productivity Hub",
    description: "A responsive productivity dashboard concept combining tasks, notes, and useful daily tools.",
    tags: ["JavaScript", "REST API", "Frontend"],
    symbol: "⌘",
    url: "#contact"
  }
];

export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET, OPTIONS");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    return res.status(200).json({ projects });
  } catch (error) {
    console.error("Projects API error:", error);
    return res.status(500).json({ error: "Unable to load projects" });
  }
}
