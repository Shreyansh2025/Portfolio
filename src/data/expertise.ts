export interface ExpertiseItem {
  number: string;
  title: string;
  focus: string;
  description: string;
  stack: string[];
  principles: string[];
}

export const EXPERTISE_AREAS: ExpertiseItem[] = [
  {
    number: '01',
    title: 'Backend Services & API Design',
    focus: 'FastAPI, Node.js & Express',
    description:
      'Building maintainable REST services and asynchronous background workers that isolate heavy processing from user-facing request paths, with clean service boundaries, explicit validation, and predictable error handling.',
    stack: ['Python', 'FastAPI', 'Node.js', 'Express.js', 'Pydantic', 'REST APIs'],
    principles: [
      'Non-blocking request flows with bounded worker concurrency for heavy tasks',
      'Strict request and response schema validation at API boundaries',
      'Fail-closed authentication and sanitized error handling across services',
    ],
  },
  {
    number: '02',
    title: 'Document Intelligence & LLM Pipelines',
    focus: 'Structured Extraction & Resilient Fallbacks',
    description:
      'Turning unstructured PDF catalogs, screenshots, and web articles into structured, validated records by pairing document parsing and media processing with LLM extraction and deterministic fallbacks.',
    stack: ['PyMuPDF', 'Pillow', 'Groq LLMs', 'Tesseract OCR', 'ONNX rembg'],
    principles: [
      'Isolated temporary file handling with guaranteed cleanup on every request',
      'Page-scoped LLM extraction backed by retry backoff and heuristic fallbacks',
      'Human-in-the-loop review flows before extracted data commits to production',
    ],
  },
  {
    number: '03',
    title: 'Hybrid Lexical & Semantic Search',
    focus: 'FAISS, BM25F & Reciprocal Rank Fusion',
    description:
      'Designing search systems that stay accurate on both exact product codes and natural-language intent—blending in-memory inverted indexes, catalog spell correction, and dense vector retrieval.',
    stack: ['FAISS', 'Sentence-Transformers', 'BM25F', 'Reciprocal Rank Fusion', 'Spell Correction'],
    principles: [
      'Atomic in-memory snapshot swaps for zero-SQL search serving and safe refreshes',
      'Hybrid ranking that balances exact identifier precision with semantic recall',
      'Versioned category configurations with safe rollback and legacy compatibility',
    ],
  },
  {
    number: '04',
    title: 'Relational Data, Real-Time & Linux Ops',
    focus: 'SQL Server, MySQL, Socket.IO & Nginx',
    description:
      'Modeling clean relational and document schemas, delivering real-time multi-client state over WebSockets, and operating backend services reliably on Linux with reverse proxying and health checks.',
    stack: ['SQL Server', 'MySQL', 'MongoDB', 'Socket.IO', 'Linux (Ubuntu)', 'Nginx', 'JWT'],
    principles: [
      'Clear database ownership boundaries between independent microservices',
      'Authenticated Socket.IO rooms for scoped, real-time client synchronization',
      'Loopback-bound services behind Nginx with explicit liveness and readiness probes',
    ],
  },
];
