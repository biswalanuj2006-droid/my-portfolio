const projects = [
  { title: "AI Lyrics Poetry Generator", description: "A creative AI project exploring the generation of poetry and lyrics from user prompts.", tags: ["AI", "Python", "Text Generation"], symbol: "✧", category: "AI / CREATIVE" },
  { title: "Cat vs Dog Classifier", description: "An image-classification project focused on distinguishing cat and dog images.", tags: ["Machine Learning", "Computer Vision", "Python"], symbol: "◈", category: "COMPUTER VISION" },
  { title: "College Project", description: "A college project included in the developer's project collection. Detailed implementation information can be added as the project is documented.", tags: ["Academic Project"], symbol: "▤", category: "ACADEMIC" },
  { title: "College Project Prototype", description: "An early prototype developed as part of college project work.", tags: ["Prototype", "Development"], symbol: "⌘", category: "ACADEMIC" },
  { title: "Emotional Awareness & Mental Health Companion", description: "A project exploring an approachable digital companion for emotional awareness and supportive wellbeing interactions.", tags: ["Python", "AI", "Wellbeing"], symbol: "♡", category: "AI / WELLBEING" },
  { title: "Hospital Management System", description: "A software project focused on organizing common hospital-management workflows and information.", tags: ["Software Development", "Management System"], symbol: "✚", category: "APPLICATION" },
  { title: "A* Algorithm Visualization", description: "A visualization project for exploring how the A* pathfinding algorithm searches for a route.", tags: ["Python", "Algorithms", "Visualization"], symbol: "⌁", category: "ALGORITHMS" },
  { title: "Jarvis Desktop Voice Assistant", description: "A desktop voice-assistant project built around voice-driven interaction and desktop tasks.", tags: ["Python", "Automation", "Voice"], symbol: "◉", category: "AUTOMATION" },
  { title: "Landmark Detection System", description: "A computer-vision project focused on detecting or identifying landmarks in images.", tags: ["Computer Vision", "Python"], symbol: "⌖", category: "COMPUTER VISION" },
  { title: "Marks Prediction System", description: "A prediction project exploring relationships between input features and student marks.", tags: ["Machine Learning", "Prediction", "Python"], symbol: "▥", category: "MACHINE LEARNING" },
  { title: "Object Detection System", description: "A computer-vision project focused on locating and identifying objects in visual input.", tags: ["Computer Vision", "Object Detection"], symbol: "▣", category: "COMPUTER VISION" },
  { title: "OpenCV Experiments", description: "A collection of experiments and practice work using OpenCV for image processing and computer vision.", tags: ["Python", "OpenCV", "Image Processing"], symbol: "◫", category: "COMPUTER VISION" },
  { title: "Portfolio Website", description: "This responsive personal portfolio, built to present projects, skills, certificates, and contact information.", tags: ["HTML", "CSS", "JavaScript", "Vercel"], symbol: "⌘", category: "WEB DEVELOPMENT" },
  { title: "RareSynth", description: "A project from the developer's project collection. More details can be added when its purpose and implementation are documented.", tags: ["Project"], symbol: "✳", category: "EXPERIMENTAL" },
  { title: "Real Estate Prediction System", description: "A machine-learning project focused on estimating real-estate values from property-related inputs.", tags: ["Machine Learning", "Prediction", "Python"], symbol: "⌂", category: "MACHINE LEARNING" },
  { title: "Student Performance Analyzer", description: "A data-analysis project for examining student performance and summarizing academic data.", tags: ["Python", "Pandas", "Data Analysis"], symbol: "▥", category: "DATA ANALYSIS" },
  { title: "Weapon Detection System", description: "A computer-vision project exploring the detection of weapon-like objects in images or video. Presented as a research/demo project, not a safety guarantee.", tags: ["Computer Vision", "Object Detection"], symbol: "◎", category: "COMPUTER VISION" }
];

export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET, OPTIONS");
    return res.status(405).json({ error: "Method not allowed" });
  }
  return res.status(200).json({ projects });
}
