import type { AIWorkItem } from '@/types/portfolio';

export const AI_WORK_ITEMS: AIWorkItem[] = [
  {
    id: 'n8n-workflows',
    title: 'n8n Automation Workflows',
    classification: 'Professional Work',
    summary:
      'Production workflow automation connecting communication channels, structured data, and LLM-generated outputs.',
    details: [
      'Built automated pipelines integrating email, Slack, spreadsheets, and third-party APIs.',
      'Incorporated LLM-based response generation to streamline repetitive manual tasks.',
    ],
    tools: ['n8n', 'LLM Integrations', 'Slack', 'Email', 'Spreadsheets', 'REST APIs'],
  },
  {
    id: 'rag-doc-chat',
    title: 'RAG Document Chat Application',
    classification: 'Internal Learning & Exploration',
    summary:
      'Hands-on retrieval-augmented generation app developed for internal AI upskilling.',
    details: [
      'Implemented document ingestion and chunking pipelines for knowledge indexing.',
      'Connected context retrieval with LLM response generation for interactive document Q&A.',
    ],
    tools: ['RAG', 'Document Ingestion', 'Retrieval', 'Generative AI'],
  },
  {
    id: 'mcp-agents',
    title: 'MCP, AI Agents & Tool Calling',
    classification: 'Internal Learning & Exploration',
    summary:
      'Structured exploration of Model Context Protocol (MCP), agent workflows, and tool-calling patterns.',
    details: [
      'Explored how MCP connects models to structured tools and external context.',
      'Shared practical learnings and prototypes during internal team knowledge-sharing sessions.',
    ],
    tools: ['MCP', 'AI Agents', 'Tool Calling', 'LLM Workflows'],
  },
];
