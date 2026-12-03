export type DiagramId = 'brochureiq' | 'bonc-search';

export interface StageInfo {
  id: string;
  name: string;
  step: string;
  shortDesc: string;
  technicalDetails: {
    title: string;
    description: string;
    stack: string[];
    keyDesignChoice: string;
    resilienceStrategy: string;
  };
}

export interface SystemArchitecture {
  id: DiagramId;
  eyebrow: string;
  title: string;
  defaultStageIdx: number;
  stages: StageInfo[];
}

export const SYSTEM_ARCHITECTURES: Record<DiagramId, SystemArchitecture> = {
  brochureiq: {
    id: 'brochureiq',
    eyebrow: 'Interactive Architecture',
    title: 'BrochureIQ Document Extraction Pipeline',
    defaultStageIdx: 2,
    stages: [
      {
        id: 'ingestion',
        name: 'Catalog Ingestion',
        step: '01',
        shortDesc: 'PDF/image validation & isolated preview rendering',
        technicalDetails: {
          title: 'Validated Catalog Ingestion & Privacy Isolation',
          description:
            'Accepts uploaded PDF and image catalogs, checks file signatures, size caps, and page bounds, and renders lightweight page thumbnails so users can select only the catalog pages they want processed.',
          stack: ['FastAPI', 'PyMuPDF', 'Pillow'],
          keyDesignChoice:
            'Keeps uploaded source PDFs in isolated temporary storage outside public media directories and generates previews before invoking heavier extraction work.',
          resilienceStrategy:
            'Source PDFs are unconditionally removed inside finally blocks after processing, ensuring clean request cleanup even when a run aborts mid-way.',
        },
      },
      {
        id: 'extraction',
        name: 'Page & Media',
        step: '02',
        shortDesc: 'High-res renders, embedded photos & parallel text',
        technicalDetails: {
          title: 'Page Rendering, Photo Extraction & Spatial Pairing',
          description:
            'Renders selected PDF pages at high resolution, extracts embedded product photos with page-quadrant positions, and gathers page text across concurrent worker threads.',
          stack: ['PyMuPDF', 'Pillow', 'ThreadPoolExecutor'],
          keyDesignChoice:
            'Preserves quadrant position metadata for extracted embedded images so each structured product can be paired with its nearest visual asset plus a browsable catalog image pool.',
          resilienceStrategy:
            'Bounded worker concurrency keeps host CPU and memory predictable during multi-page brochure runs while isolating individual page failures.',
        },
      },
      {
        id: 'llm-structuring',
        name: 'LLM Structuring',
        step: '03',
        shortDesc: 'Page-by-page Groq LLM parsing with fallback',
        technicalDetails: {
          title: 'Groq LLM Product Structuring & Deterministic Fallback',
          description:
            'Transforms raw catalog page text into typed product records (names, models, categories, descriptions, and specifications) page by page using OpenAI-compatible Groq chat completions.',
          stack: ['Groq LLM', 'Pydantic', 'Heuristic Fallback'],
          keyDesignChoice:
            'Processes catalogs page-by-page into strict typed schemas rather than feeding entire multi-page PDFs into a single unconstrained prompt.',
          resilienceStrategy:
            'Applies exponential backoff on rate-limit or upstream server errors and degrades gracefully to a deterministic heuristic parser if the LLM provider is unavailable.',
        },
      },
      {
        id: 'cleanup-review',
        name: 'Cleanup & Review',
        step: '04',
        shortDesc: 'Local ONNX background removal & inline review UI',
        technicalDetails: {
          title: 'Local ONNX Background Studio & Human Verification',
          description:
            'Cleans product thumbnails locally using a cached ONNX segmentation model and presents extracted items in a React/TypeScript review workspace where users refine fields and swap photos before saving.',
          stack: ['ONNX rembg (u2netp)', 'React', 'TypeScript'],
          keyDesignChoice:
            'Warms and caches the lightweight u2netp ONNX session once per service process and caps oversized image dimensions for predictable CPU execution.',
          resilienceStrategy:
            'Human-in-the-loop editing ensures ambiguous catalog entries are verified cleanly before entering the production catalog.',
        },
      },
      {
        id: 'persistence-sync',
        name: 'Store & Sync',
        step: '05',
        shortDesc: 'SQL Server persistence & search index refresh',
        technicalDetails: {
          title: 'Relational Persistence & Decoupled Search Sync',
          description:
            'Persists verified brochure history and product records into Microsoft SQL Server via SQLAlchemy and notifies the decoupled search service to refresh its local product index after commits or deletions.',
          stack: ['SQL Server', 'SQLAlchemy', 'Authenticated REST Sync'],
          keyDesignChoice:
            'Maintains a strict service boundary between document extraction and search indexing so heavy PDF/image dependencies never burden search latency.',
          resilienceStrategy:
            'Public API error responses are sanitized cleanly, and search index refresh failures are isolated so saved catalog records remain durable in SQL Server.',
        },
      },
    ],
  },
  'bonc-search': {
    id: 'bonc-search',
    eyebrow: 'Interactive Architecture',
    title: 'BONC Search AI & Admin Platform',
    defaultStageIdx: 3,
    stages: [
      {
        id: 'query-understanding',
        name: 'Query Cleanup',
        step: '01',
        shortDesc: 'Normalization & catalog-vocabulary spell correction',
        technicalDetails: {
          title: 'Query Understanding & Catalog-Aware Spell Correction',
          description:
            'Normalizes incoming B2B queries, preserves valid domain compounds and standard English terms, and corrects typos toward known catalog vocabulary using bounded per-index caches.',
          stack: ['FastAPI', 'pyspellchecker', 'difflib'],
          keyDesignChoice:
            'Protects valid dictionary words and space-collapsed compounds from aggressive over-correction while targeting genuine misspellings of catalog terms.',
          resilienceStrategy:
            'Bounded correction caches reset cleanly on every index rebuild to prevent stale vocabulary drift or unbounded memory growth.',
        },
      },
      {
        id: 'lexical-retrieval',
        name: 'Lexical Index',
        step: '02',
        shortDesc: 'Zero-SQL inverted index, BM25F & synonym groups',
        technicalDetails: {
          title: 'In-Memory Lexical Retrieval & Synonym Expansion',
          description:
            'Evaluates exact phrases, boundary-safe partial terms, and weighted BM25F field scoring with business-type synonym expansion and typed filters directly in memory.',
          stack: ['Inverted Index', 'BM25F', 'Typed Filters'],
          keyDesignChoice:
            'Executes search requests entirely against in-memory snapshots with zero per-request SQL queries, narrowing candidate scans through inverted token lists.',
          resilienceStrategy:
            'Atomic snapshot pointer swaps guarantee in-flight search threads always read one internally consistent catalog state during scheduled refreshes.',
        },
      },
      {
        id: 'semantic-retrieval',
        name: 'FAISS Vectors',
        step: '03',
        shortDesc: 'Shared MiniLM embeddings & dense vector search',
        technicalDetails: {
          title: 'Shared Embedding Singleton & FAISS Dense Retrieval',
          description:
            'Encodes catalog documents and search queries with a single shared Sentence-Transformers model into normalized FAISS vector indexes for conceptual matching beyond exact keywords.',
          stack: ['FAISS', 'Sentence-Transformers', 'NumPy'],
          keyDesignChoice:
            'Loads one cached embedding model instance per worker process so multiple catalog indexes share memory rather than duplicating weights.',
          resilienceStrategy:
            'Minimum similarity thresholds and shared-word guardrails prevent loosely related records from crowding out precise matches.',
        },
      },
      {
        id: 'hybrid-ranking',
        name: 'Hybrid Fusion',
        step: '04',
        shortDesc: 'BM25F + FAISS Reciprocal Rank Fusion & legacy compat',
        technicalDetails: {
          title: 'Hybrid Ranking, RRF & Legacy Compatibility',
          description:
            'Combines lexical precision with FAISS semantic recall via Reciprocal Rank Fusion (RRF) in the General Search Platform and tiered exact/partial/semantic merging in legacy B2B search.',
          stack: ['Reciprocal Rank Fusion', 'Pydantic', 'Async Execution'],
          keyDesignChoice:
            'Keeps strict response envelopes and pagination contracts intact so existing web clients benefit from upgraded search quality without breaking changes.',
          resilienceStrategy:
            'Concurrent per-source queries isolate individual source errors so partial failures do not bring down unified search responses.',
        },
      },
      {
        id: 'admin-console',
        name: 'Admin Console',
        step: '05',
        shortDesc: 'Live search testing, versioned configs & rollback',
        technicalDetails: {
          title: 'Search Admin Dashboard, Versioning & Rollback',
          description:
            'Equips administrators with a React/TypeScript control plane backed by FastAPI to inspect health and logs, test live search behavior, manage category configurations, and roll back versions safely.',
          stack: ['React', 'TypeScript', 'FastAPI', 'SQL Server'],
          keyDesignChoice:
            'Tracks category schemas, field visibility, and synonyms as explicit versioned records rather than mutable in-place edits.',
          resilienceStrategy:
            'Fail-closed external token authentication and atomic configuration rollback ensure unsafe search changes can be reverted immediately.',
        },
      },
    ],
  },
};
