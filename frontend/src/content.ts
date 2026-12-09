/**
 * EDIT YOUR PORTFOLIO HERE.
 * Add files under frontend/public/assets and reference them with /assets/... paths.
 */
export const site = {
  name: 'Anuj Biswal',
  initials: 'AB',
  role: 'AI/ML Engineer',
  secondaryRole: 'Computer Science Undergraduate',
  intro: 'I build practical software at the intersection of artificial intelligence, machine learning, and thoughtful engineering.',
  about: 'I am a Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning. I enjoy turning ideas into useful software, exploring intelligent systems, and building reliable applications with clean, maintainable code.',
  // Add your public contact email here. Leave empty to hide email actions until configured.
  email: '',
  github: 'https://github.com/biswalanuj2006-droid',
  linkedin: 'https://www.linkedin.com/in/anuj-biswal-ab9b5a37a/',
  location: 'Odisha, India',
  resume: '', // After adding your PDF, set to '/assets/resume/Anuj_Biswal_Resume.pdf'.
  profileImage: '/assets/profile/profile.jpg',
  graduation: '2029',
};

export const skills = [
  { category: 'Programming Languages', items: ['Python', 'JavaScript', 'C'] },
  { category: 'Frontend Development', items: ['HTML', 'CSS', 'React', 'TypeScript'] },
  { category: 'Backend Development', items: ['Django', 'REST APIs'] },
  { category: 'AI / Machine Learning', items: ['Machine Learning', 'Artificial Intelligence', 'Data Analysis'] },
  { category: 'Databases', items: ['SQL'] },
  { category: 'Tools & Technologies', items: ['Git', 'GitHub', 'VS Code', 'Postman'] },
];

export const projects = [
  {
    title: 'Emotional-Aware Mental Health Companion',
    description: 'A mental-health companion concept focused on emotionally aware interactions and supportive digital experiences.',
    technologies: ['Python', 'Django', 'AI/ML'],
    image: '/assets/projects/emotional-companion.jpg',
    github: 'https://github.com/biswalanuj2006-droid/emotional_aware_mental_health_companion-main',
    demo: '',
    featured: true,
  },
];

export const education = [
  {
    duration: '2025 — 2029',
    degree: 'B.Tech · Computer Science (AI & ML)',
    institution: 'GIET University, Gunupur',
    details: 'Building a strong foundation in computer science, software development, and intelligent systems.',
  },
];

// Add verified certificates. Images belong in public/assets/certificates/.
export const certifications: { title: string; issuer: string; date: string; image?: string; url?: string }[] = [];

// Add internships, freelance work, or meaningful technical experience here.
export const experience: { duration: string; role: string; organization: string; description: string }[] = [];
