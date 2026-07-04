import { CVData } from './types';

export const defaultCVData: CVData = {
  contact: {
    name: "LAM ROZA",
    title: "Digital Economy Student & Tech Enthusiast",
    phone: "+855 88 494 1096",
    email: "rozalam64@gmail.com",
    address: "Street 2002, Teuk Thla, Sen Sok, Phnom Penh, Cambodia",
    github: "github.com/rozalam", // Placeholder links that can be edited
    linkedin: "linkedin.com/in/roza-lam",
    website: "roza-portfolio.netlify.app",
    birthDate: "November 10, 2006",
    gender: "Male",
    nationality: "Cambodian",
    maritalStatus: "Single",
    religion: "Buddhism"
  },
  summary: "Motivated and tech-savvy Digital Economy student with a strong foundation in modern business concepts and digital trends. Possesses exceptional interpersonal and communication skills, with a natural ability to confidently build rapport, trust, and positive relationships with new people. Quick to learn, highly adaptable, and eager to bring a strong work ethic and professional attitude to an entry-level role.",
  education: [
    {
      id: "edu-1",
      degree: "Bachelor's Degree in Digital Economy (Year 1)",
      institution: "National University of Management",
      period: "2025 – Present",
      description: "Developing foundational knowledge in digital business frameworks, economics, and modern technology trends."
    },
    {
      id: "edu-2",
      degree: "High School Diploma",
      institution: "Phnom Penh High School",
      period: "Graduated: 2024",
      description: "Successfully completed secondary education with a strong academic focus, laying a solid foundation for university studies."
    }
  ],
  skills: [
    {
      id: "skill-1",
      name: "Relationship Building & Communication",
      description: "Highly skilled at initiating conversations, active listening, and building immediate rapport with strangers and customers.",
      level: 95,
      category: "interpersonal"
    },
    {
      id: "skill-2",
      name: "Digital Literacy & Tech Savviness",
      description: "Fast learner of new software, digital tools, and online business platforms.",
      level: 88,
      category: "technical"
    },
    {
      id: "skill-3",
      name: "Adaptability & Interpersonal Skills",
      description: "Comfortable stepping into new environments, handling diverse personalities, and working effectively in teams.",
      level: 92,
      category: "interpersonal"
    },
    {
      id: "skill-4",
      name: "Problem-Solving & Critical Thinking",
      description: "Strong critical thinking skills enhanced by academic training in economic principles.",
      level: 85,
      category: "core"
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Academic Presentations & Teamwork",
      subtitle: "University Projects | Group Leader & Presenter",
      description: "Collaborated effectively with classmates on group assignments, demonstrating strong teamwork and coordination. Utilized strong verbal communication skills to present ideas clearly during classroom discussions and presentations.",
      highlights: [
        "Led multiple group presentations in Economics and Digital Platforms modules",
        "Coordinated project tasks and timelines among 5 classmates, earning Top Grade honors",
        "Designed slide presentations and interactive demonstrations using modern digital tools"
      ]
    }
  ],
  languages: [
    {
      id: "lang-1",
      language: "Khmer",
      proficiency: "Native proficiency"
    },
    {
      id: "lang-2",
      language: "English",
      proficiency: "Professional Working proficiency"
    }
  ]
};
