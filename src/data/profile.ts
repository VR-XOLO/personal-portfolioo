import type { ProfileData } from '@/types/portfolio';

export const PROFILE: ProfileData = {
  name: 'Mohammad Sahil',
  roleTitle: 'MERN Stack Developer | React.js | Next.js | Node.js',
  positioning:
    'Full-Stack Developer focused on React, Node.js, and AI-powered automation.',
  heroHeadline:
    'Building modern web experiences with React, Node.js & AI-powered automation.',
  heroSubheadline:
    'MERN Stack Developer with 2+ years of professional experience building responsive applications, integrations, and automation workflows.',
  location: 'Chandigarh, India',
  email: 'mohdsahil3718@gmail.com',
  experienceSummary: '2+ years of professional experience',
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Punjab University',
    period: '2020 – 2023',
    score: '77%',
  },
  aboutParagraphs: [
    'I am a MERN Stack Developer based in Chandigarh, India, with 2+ years of professional experience building responsive, user-focused web applications. Frontend engineering with React.js, JavaScript, and TypeScript is my strongest area, paired with hands-on Next.js and Gatsby experience across client projects.',
    'Beyond frontend delivery, I contribute to full-stack Node.js, Express.js, and MongoDB development for in-house products, implement payment integrations such as Razorpay and Bitcoin, optimize SEO and Lighthouse performance, and build practical n8n and AI-powered automation workflows.',
  ],
  focusAreas: [
    {
      title: 'Frontend Engineering',
      description:
        'Primary strength in React.js, TypeScript, state management, responsive UI architecture, and Lighthouse performance optimization.',
      emphasis: 'primary',
    },
    {
      title: 'Full-Stack MERN & Integrations',
      description:
        'Node.js, Express.js, and MongoDB APIs, JWT authentication, Socket.IO real-time messaging, and Razorpay / Bitcoin payment flows.',
      emphasis: 'secondary',
    },
    {
      title: 'AI & Workflow Automation',
      description:
        'Production n8n workflows connecting email, Slack, spreadsheets, and LLMs, alongside internal RAG document-chat and MCP exploration.',
      emphasis: 'exploration',
    },
  ],
  resumeAsset: {
    path: '/assets/resume/Mohammad_Sahil_Resume.pdf',
    isVerifiedPublic: true,
    note: 'Direct PDF copy of Mohammad Sahil’s resume for recruiters and hiring teams.',
  },
};
