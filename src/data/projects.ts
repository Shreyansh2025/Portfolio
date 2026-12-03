import type { DiagramId } from './architecture.ts';

export interface ProjectData {
  id: string;
  title: string;
  resumeTitle: string;
  affiliation: string;
  tagline: string;
  category: string;
  summary: string;
  technologies: string[];
  problem: string;
  contribution: string;
  technicalApproach: string;
  outcomes: string[];
  resumeBullets: string[];
  githubUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
  diagramId?: DiagramId;
}

export const PROJECTS: ProjectData[] = [
  {
    id: 'brochureiq',
    title: 'BrochureIQ',
    resumeTitle: 'BrochureIQ: B2B Product Extraction Platform',
    affiliation: 'BONC Project · Costipro Technologies',
    tagline: 'AI Document Extraction, LLM Structuring & Catalog Normalization',
    category: 'Document Intelligence · Applied AI & Backend',
    summary:
      'Built for BONC Network to convert uploaded PDF and image vendor catalogs into structured, reviewable product records using PyMuPDF, Pillow, Groq LLMs with a deterministic heuristic fallback, and local ONNX background removal over SQL Server.',
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'SQL Server',
      'PyMuPDF',
      'Pillow',
      'Groq LLM',
      'ONNX rembg',
      'Pydantic',
    ],
    problem:
      'B2B suppliers work with multi-page PDF brochures and scanned catalogs featuring inconsistent layouts and embedded product photos. Manually transcribing specifications and cropping imagery into structured listings was tedious and error-prone.',
    contribution:
      'Engineered the FastAPI document ingestion and extraction backend, PyMuPDF/Pillow page rendering and embedded photo extraction, Groq LLM structuring pipeline with deterministic heuristic fallback, cached ONNX rembg background studio, Pydantic validation, and React/TypeScript catalog review workflow.',
    technicalApproach:
      'Validates incoming PDF and image uploads in isolated temporary storage cleaned up immediately after processing. PyMuPDF and Pillow render selected pages and extract embedded product photos with spatial quadrant cues, while Groq LLMs structure product listings page-by-page with retry handling and a deterministic fallback. Local ONNX u2netp segmentation handles product image cleanup before records commit to SQL Server.',
    outcomes: [
      'End-to-end vendor catalog extraction pipeline powering structured B2B product onboarding for BONC Network',
      'Fault-tolerant LLM structuring with rate-limit backoff and deterministic heuristic fallback',
      'Cached local ONNX background removal studio paired with inline human review and automated unit tests',
    ],
    resumeBullets: [
      'Converts uploaded PDF/image catalogs into structured, searchable product data via PyMuPDF, image processing, and Groq LLM extraction with deterministic fallback for client BONC Network.',
      'Automated embedded photo extraction and local ONNX background removal with strict schema validation and an interactive React/TypeScript catalog review flow.',
    ],
    githubUrl: 'https://github.com/Shreyansh2025/BONC_Project',
    demoUrl: 'https://boncnetwork.com',
    demoLabel: 'Client Site',
    diagramId: 'brochureiq',
  },
  {
    id: 'bonc-search-platform',
    title: 'BONC Search AI & Admin Platform',
    resumeTitle: 'BONC Search AI & Search Admin Platform',
    affiliation: 'BONC Project · Costipro Technologies',
    tagline: 'Hybrid Lexical + FAISS Semantic Retrieval & Versioned Admin Console',
    category: 'Intelligent Search · Retrieval & Platform Engineering',
    summary:
      'Enhanced BONC Network’s hybrid B2B search services and built the Search AI Admin Platform—combining in-memory lexical matching, catalog-vocabulary spell correction, FAISS semantic embeddings, and BM25F + Reciprocal Rank Fusion (RRF) ranking with versioned category configuration and atomic rollback.',
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'SQL Server',
      'FAISS',
      'Sentence-Transformers',
      'BM25F / RRF',
      'Pydantic',
    ],
    problem:
      'B2B catalog queries blend exact brand names, categories, synonyms, and real-world typos where rigid keyword queries miss valid listings—while platform operators needed safe relevance testing, category management, and legacy API compatibility.',
    contribution:
      'Improved query understanding, catalog spell correction, category handling, and backward compatibility across the hybrid search service, and built the React/TypeScript + FastAPI Search AI Admin Dashboard for live search testing, versioned category configurations, and atomic rollback.',
    technicalApproach:
      'Serves search requests from atomic in-memory snapshots backed by SQL Server, pairing exact and weighted lexical matching with catalog-aware spell correction and FAISS dense semantic retrieval (Sentence-Transformers). The General Search Platform merges BM25F lexical scores with FAISS vectors via Reciprocal Rank Fusion (RRF) and exposes versioned category rules, rollback controls, and search diagnostics in the Admin UI.',
    outcomes: [
      'Hybrid lexical + FAISS semantic retrieval maintaining backward compatibility for legacy B2B search',
      'BM25F + Reciprocal Rank Fusion ranking with synonym groups, typed filters, and catalog spell correction',
      'React + FastAPI Admin Console supporting live search testing, versioned category configs, and atomic rollback',
    ],
    resumeBullets: [
      'Enhanced hybrid B2B search combining lexical matching, catalog-vocabulary spell correction, and FAISS semantic retrieval (Sentence-Transformers) with legacy search compatibility.',
      'Built a React and FastAPI Search AI Admin Platform implementing BM25F + RRF ranking, live search testing, versioned category configurations, and atomic rollback.',
    ],
    demoUrl: 'https://boncnetwork.com',
    demoLabel: 'Client Site',
    diagramId: 'bonc-search',
  },
  {
    id: 'second-brain',
    title: 'Second Brain',
    resumeTitle: 'Second Brain: AI Knowledge Management Platform',
    affiliation: 'Personal Full-Stack System',
    tagline: 'AI Knowledge Vault with Telegram Bot, Background Ingestion & Live Sync',
    category: 'Knowledge Systems · Applied AI & Real-Time',
    summary:
      'A deployed full-stack personal knowledge vault that captures YouTube videos, web articles, notes, and screenshots from the web app or a linked Telegram bot—running a non-blocking background AI pipeline for TL;DR summaries, entity extraction, and real-time Socket.IO sync.',
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Groq',
      'Cloudinary',
      'Tesseract.js',
      'Socket.IO',
      'Telegraf',
      'YouTube Data API',
    ],
    problem:
      'Developers and students save videos, web articles, notes, and screenshots across disconnected apps, losing context and struggling to search inside visual captures or long tutorials later.',
    contribution:
      'Built the React frontend, Express/MongoDB backend with JWT multi-user auth, Cloudinary uploads via Multer, Tesseract.js + Groq + YouTube Data API media discovery pipeline, Telegraf Telegram bot, SSRF-safe article ingestor, and Socket.IO real-time sync.',
    technicalApproach:
      'Resource saves return immediately while a concurrency-throttled background worker fetches YouTube transcripts or SSRF-safe article text (blocking loopback and private network ranges) and calls Groq LLMs to produce 3-bullet TL;DR summaries and clickable entity tags. Screenshot uploads run through Tesseract.js OCR and Groq parsing to match YouTube videos, syncing updates live over authenticated Socket.IO rooms and updating Telegram replies in place.',
    outcomes: [
      'Deployed multi-user web app on Vercel with JWT authentication and Cloudinary media storage via Multer',
      'Linked Telegraf Telegram bot and background AI pipeline producing 3-bullet TL;DRs and entity chips',
      'SSRF-safe article extraction, screenshot-to-YouTube discovery, and real-time Socket.IO sync',
    ],
    resumeBullets: [
      'Built and deployed an AI-powered personal knowledge vault with JWT-authenticated multi-user support; images stored on Cloudinary via Multer.',
      'Engineered an AI pipeline (Tesseract.js OCR + Groq Llama 3 + YouTube Data API), Telegraf Telegram bot, SSRF-safe background ingestion, and Socket.IO real-time sync.',
    ],
    githubUrl: 'https://github.com/Shreyansh2025/second-brain',
    demoUrl: 'https://second-brain-ten-phi.vercel.app',
    demoLabel: 'Live Demo',
  },
  {
    id: 'safeher',
    title: 'SafeHer',
    resumeTitle: 'SafeHer: Women’s Safety Application',
    affiliation: 'Personal Full-Stack & IoT System',
    tagline: 'Mobile Emergency Platform, Guardian Web Map & ESP8266 Wi-Fi Trigger',
    category: 'Critical Systems · Real-Time & IoT',
    summary:
      'A women’s safety platform combining a React Native/Expo mobile app, a Node.js/Express + MySQL backend, a token-protected Guardian Web map portal (Leaflet + Socket.IO), Twilio/Vonage emergency alerts, and an Arduino + ESP8266 Wi-Fi hardware SOS prototype.',
    technologies: [
      'React Native',
      'Expo',
      'React',
      'Leaflet',
      'Node.js',
      'Express.js',
      'MySQL',
      'Socket.IO',
      'Twilio',
      'Vonage',
      'ESP8266',
    ],
    problem:
      'In personal safety emergencies, users need reliable SOS activation—including physical hardware triggers—while designated contacts need instant browser access to live location and alert status without installing an app.',
    contribution:
      'Developed the Express + Sequelize/MySQL backend, JWT-authenticated Socket.IO location stream, token-protected Guardian Web map portal, Twilio (WhatsApp/voice) and Vonage (SMS) integrations, React Native/Expo client, and Arduino + ESP8266 Wi-Fi hardware prototype.',
    technicalApproach:
      'Persists active SOS sessions in MySQL (enforcing one active emergency per user) and generates expiring random Guardian links for each saved contact. The mobile app streams live location coordinates via authenticated Socket.IO rooms to the Leaflet-based Guardian Web map, while an Arduino button wired to an ESP8266 NodeMCU sends authenticated HTTPS SOS triggers over Wi-Fi.',
    outcomes: [
      'Full emergency lifecycle spanning mobile client, Express/MySQL API, and expiring Guardian Web map links',
      'Multi-channel notification dispatch via Twilio (WhatsApp & voice calls) and Vonage (SMS)',
      'Working Arduino + ESP8266 NodeMCU Wi-Fi hardware prototype for physical SOS activation',
    ],
    resumeBullets: [
      'Built a women’s safety application featuring SOS alerts, real-time location tracking, emergency contact notifications, and a Guardian Web portal.',
      'Integrated Twilio/Vonage for messaging and voice alerts, JWT-based authentication, MySQL persistence, and an ESP8266 Wi-Fi IoT prototype for hardware-triggered emergencies.',
    ],
    githubUrl: 'https://github.com/Shreyansh2025/SafeHer',
  },
];
