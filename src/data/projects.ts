import type { ProjectItem } from '@/types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'prizepump',
    title: 'PrizePump',
    role: 'Frontend Developer',
    category: 'Client / Professional',
    summary:
      'React-based web application featuring user authentication, REST API connectivity, and multi-method checkout.',
    contribution: [
      'Developed major portions of the frontend for a React-based web application.',
      'Implemented authentication, REST API integrations, and frontend payment flows for Razorpay and Bitcoin, including transaction states.',
    ],
    technologies: ['React.js', 'JavaScript', 'REST APIs', 'Razorpay', 'Bitcoin Payments'],
    previewVariant: 'fintech',
    linkNotice: 'Client project — live link & screenshots withheld pending permission.',
  },
  {
    id: 'node-talk',
    title: 'Node Talk',
    role: 'MERN Stack Developer',
    category: 'Personal Project',
    summary:
      'Real-time chat application built end-to-end on the MERN stack with instant bi-directional messaging via Socket.IO.',
    contribution: [
      'Built a real-time chat application using the MERN stack and Socket.IO.',
      'Implemented JWT authentication, Bcrypt.js password hashing, MongoDB data management, and RESTful & Avatar API integration.',
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.IO', 'JWT', 'Bcrypt.js'],
    previewVariant: 'realtime',
    linkNotice: 'Repository & live demo URL pending verification.',
  },
  {
    id: 'villaway',
    title: 'VillaWay',
    role: 'Frontend / SEO & Performance',
    category: 'Client / Professional',
    summary:
      'Client web experience focused on responsive UI delivery, search optimization, and Core Web Vitals performance.',
    contribution: [
      'Contributed to frontend development and SEO requirements.',
      'Used Lighthouse to analyze and improve loading performance and overall user experience.',
    ],
    technologies: ['React.js', 'HTML5', 'CSS3', 'SEO', 'Lighthouse'],
    previewVariant: 'performance',
    linkNotice: 'Client project — live link & screenshots withheld pending permission.',
  },
  {
    id: 'vibras',
    title: 'Vibras',
    role: 'Frontend Developer',
    category: 'Client / Professional',
    summary:
      'Iterative frontend page delivery and feature enhancements built cleanly inside an existing client codebase.',
    contribution: [
      'Developed frontend pages, implemented feature updates, and delivered client-requested changes within an existing codebase.',
    ],
    technologies: ['React.js', 'JavaScript', 'CSS3', 'REST APIs'],
    previewVariant: 'editorial',
    linkNotice: 'Client project — live link & screenshots withheld pending permission.',
  },
  {
    id: 'n8n-automation',
    title: 'n8n Automation Projects',
    role: 'Automation / AI Workflows',
    category: 'Professional / Automation',
    summary:
      'Automated operational pipelines orchestrating messaging tools, spreadsheets, external APIs, and LLM responses.',
    contribution: [
      'Developed workflows connecting email, Slack, spreadsheets, APIs, and LLM-based services to automate repetitive manual processes.',
    ],
    technologies: ['n8n', 'LLM Integrations', 'REST APIs', 'Slack', 'Email', 'Spreadsheets'],
    previewVariant: 'automation',
    linkNotice: 'Internal workflow architecture — abstract diagram preview shown.',
  },
  {
    id: 'rag-document-chat',
    title: 'RAG Document Chat',
    role: 'Internal Learning Project',
    category: 'Internal Learning Project',
    summary:
      'Practical retrieval-augmented generation application for querying uploaded documents with grounded AI answers.',
    contribution: [
      'Built a practical document-chat application covering document ingestion, retrieval, and AI-generated responses.',
    ],
    technologies: ['RAG', 'LLM Integrations', 'Generative AI', 'Document Retrieval'],
    previewVariant: 'rag',
    linkNotice: 'Internal learning project — architecture preview shown.',
  },
];
