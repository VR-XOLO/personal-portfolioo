import type { ExperienceItem } from '@/types/portfolio';

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'webspero-solutions',
    role: 'Associate Web Developer',
    company: 'Webspero Solutions',
    period: 'June 2024 – Present',
    type: 'Full-Time',
    summary:
      'Leading frontend implementation across client web applications while contributing to in-house MERN backend services, payment flows, SEO optimization, and n8n/AI automation.',
    highlights: [
      'Develop and maintain responsive web applications primarily using React.js, with hands-on experience in Next.js and Gatsby across client projects.',
      'Contribute to backend development using Node.js, Express.js, and MongoDB, including authentication, API development, database operations, and integrations for an in-house project.',
      'Integrate REST APIs, authentication flows, forms, and third-party services.',
      'Implement frontend payment flows for Razorpay and Bitcoin, including payment UI, API integration, and success/failure handling.',
      'Build reusable frontend components and implement features from business requirements, designs, and client feedback.',
      'Work on SEO and performance optimization, including Lighthouse-based analysis.',
      'Build n8n automation workflows involving email, Slack, spreadsheets, APIs, and LLM-based responses.',
      'Built a RAG-based document-chat application for internal AI learning; explored MCP, AI agents, tool calling, and generative AI, and shared learnings in internal sessions.',
      'Debug production and development issues, collaborate with backend developers, communicate with clients, estimate tasks, and provide technical updates.',
    ],
    technologies: [
      'React.js',
      'Next.js',
      'Gatsby',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Razorpay',
      'n8n',
      'RAG',
      'Lighthouse',
    ],
  },
  {
    id: 'deftsoft-infomatics',
    role: 'React.js Developer',
    company: 'Deftsoft Infomatics',
    period: 'November 2023 – January 2024',
    type: 'Professional Experience',
    summary:
      'Focused on building responsive React.js interfaces, Redux state management, API integration, and UI defect resolution.',
    highlights: [
      'Developed responsive interfaces using React.js and Ant Design.',
      'Managed application state with Redux and integrated APIs.',
      'Worked on UI components, debugging, and application enhancements; used Mantis for issue tracking.',
    ],
    technologies: ['React.js', 'Ant Design', 'Redux', 'REST APIs', 'Mantis'],
  },
];
