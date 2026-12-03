# Shreyansh Surana — Master Context (`CONTEXT.md`)

> **Purpose:** Clean, verified single-source-of-truth profile for engineers, recruiters, collaborators, and AI assistants. Every fact below is verified against primary academic records, internship artifacts, and shipped codebases—with zero invented metrics and strict privacy/confidentiality boundaries.

---

## 1. Identity & Academic Background

- **Name:** Shreyansh Surana
- **Location:** Mandsaur, Madhya Pradesh, India
- **Education:** B.Tech in Computer Science and Engineering — **Mandsaur University** (`2023 – 2027`)
  - **CGPA:** `8.32 / 10.0` (verified through Semester VI, June 2026)
- **Career Focus:** Seeking **2027 Software Engineering & Backend Engineering roles** (plus Applied AI / Hybrid Search backend work)
- **Core Problem-Solving Baseline:** `300+` DSA problems solved in C++ on LeetCode; **GATE 2026 Qualified (CS)**

### Public Links
- **Portfolio:** https://shreyansh-surana.ai.studio/
- **Email:** `shreyanshsurana100@gmail.com`
- **GitHub:** https://github.com/Shreyansh2025
- **LinkedIn:** https://www.linkedin.com/in/shreyansh-surana-dev
- **LeetCode:** https://leetcode.com/u/ShreyanshSurana
- **X (Twitter):** https://x.com/Shreyansh_1_0

---

## 2. Verified Work Experience

### Costipro Technologies Pvt. Ltd. | BONC Network
**Software Engineering Intern** · `July 2026 – Nov 2026` · Remote
- Developed Python, FastAPI, and SQL Server backend services powering BONC Network’s AI platforms (`boncnetwork.com`) for catalog document extraction and B2B search workflows.
- Engineered **BrochureIQ**’s extraction pipeline combining PyMuPDF/Pillow image and page processing, Tesseract OCR, Groq LLMs (with deterministic heuristic fallback), and local ONNX background removal for structured product verification.
- Enhanced **BONC Search AI** by improving query understanding, catalog-aware spell correction, category handling, and backward compatibility for legacy B2B search.
- Built the **Search AI Admin Dashboard** using React, TypeScript, and FastAPI for real-time search testing, versioned category configuration management, atomic rollback, and admin control.

### Heal Bharat
**Frontend Web Development Intern** · `Jan 2025 – Feb 2025` · India
- Developed responsive, interactive web applications focusing on semantic structure, cross-browser compatibility, and dynamic UI state management.

---

## 3. Flagship Projects

### 1. BrochureIQ — B2B Product Extraction Platform *(BONC Project)*
- **Stack:** Python, FastAPI, React, TypeScript, Tailwind CSS, SQL Server, PyMuPDF, Pillow, Groq LLM, ONNX `rembg` (`u2netp`), Pydantic
- **Public Links:** [GitHub (`BONC_Project`)](https://github.com/Shreyansh2025/BONC_Project) · [Client Site (`boncnetwork.com`)](https://boncnetwork.com)
- **Architecture Summary:** Validates uploaded PDF/image catalogs in isolated temporary storage (cleaned up unconditionally in `finally` blocks), renders page previews and extracts embedded product photos with spatial quadrant cues via PyMuPDF + Pillow, runs page-by-page Groq LLM structuring with retry backoff and deterministic heuristic fallback, cleans product images locally with cached ONNX `rembg` (`u2netp`), provides an inline React/TypeScript review studio, persists records in SQL Server via SQLAlchemy, and notifies the decoupled search service to refresh its index.

### 2. BONC Search AI & Admin Platform *(BONC Project)*
- **Stack:** Python, FastAPI, React, TypeScript, SQL Server, FAISS, Sentence-Transformers (`all-MiniLM-L6-v2`), BM25F / Reciprocal Rank Fusion (RRF), Pydantic
- **Public Links:** [Client Site (`boncnetwork.com`)](https://boncnetwork.com) *(service repositories are private and intentionally omitted)*
- **Architecture Summary:** Serves B2B company and product queries from atomic in-memory snapshots (zero per-request SQL) pairing exact/partial inverted lexical indexes, catalog-vocabulary spell correction, and FAISS dense semantic embeddings while preserving legacy response contracts. The General Search Platform & React/FastAPI Admin Console adds BM25F + FAISS Reciprocal Rank Fusion (RRF), typed filters, synonym groups, live search testing, versioned category configurations, atomic rollback, and fail-closed token verification.

### 3. Second Brain — AI Knowledge Management Platform *(Personal)*
- **Stack:** React, Node.js, Express.js, MongoDB, Groq, Cloudinary, Multer, Tesseract.js, Socket.IO, Telegraf, YouTube Data API
- **Public Links:** [GitHub (`second-brain`)](https://github.com/Shreyansh2025/second-brain) · [Live Demo](https://second-brain-ten-phi.vercel.app)
- **Architecture Summary:** Deployed multi-user personal knowledge vault with JWT authentication and Cloudinary image storage. Captures YouTube videos, articles, notes, and screenshots from the web UI or a linked Telegraf Telegram bot. Runs non-blocking, concurrency-throttled background ingestion (YouTube transcript/metadata synthesis + SSRF-safe web article extraction blocking loopback/private IP ranges) to generate 3-bullet TL;DR summaries and clickable entity chips, matches YouTube videos from screenshots/reels via Tesseract.js + Groq + YouTube Data API, and syncs live via authenticated Socket.IO rooms.

### 4. SafeHer — Women’s Safety Application *(Personal / 7th Sem)*
- **Stack:** React Native, Expo, React, Leaflet, Node.js, Express.js, Sequelize, MySQL, Socket.IO, Twilio, Vonage, Arduino, ESP8266 NodeMCU
- **Public Links:** [GitHub (`SafeHer`)](https://github.com/Shreyansh2025/SafeHer)
- **Architecture Summary:** Full emergency lifecycle spanning a React Native/Expo mobile client, an Express + MySQL API (enforcing one active SOS per user), expiring token-protected Guardian Web map links (Leaflet + Socket.IO live location streaming), multi-channel emergency dispatch via Twilio (WhatsApp & voice calls) and Vonage (SMS), JWT authentication, and an Arduino + ESP8266 NodeMCU Wi-Fi hardware prototype for physical SOS triggering.

---

## 4. Verified Technical Skills

- **Languages:** C++, Python, JavaScript (ES6+), TypeScript, HTML5, CSS3, SQL
- **Frontend:** React.js, Tailwind CSS, DOM Manipulation
- **Backend & Databases:** Node.js, Express.js, FastAPI, MongoDB, SQL Server, MySQL, Socket.io, RESTful API Design
- **Applied AI & Search:** Groq LLMs, FAISS, Sentence-Transformers, PyMuPDF, Tesseract OCR, ONNX `rembg`
- **Core & Tools:** Git, GitHub, Linux (Ubuntu), Nginx, JWT, OAuth 2.0, Postman, Data Structures & Algorithms

---

## 5. Leadership & Achievements

### Leadership & Community
- **Google Gemini Student Ambassador** (`April 2026 – Sept 2026`, Mandsaur University): Promoted AI advocacy through interactive online sessions and prompt-writing challenges; achieved **“The Architect (Gold)”** tier.
- **GeeksforGeeks – Design & Creative Head (Campus Mantri Team)** (`August 2025 – May 2026`, Mandsaur University): Led visual branding and graphic design for coding contests and technical workshops using Figma and Canva.

### Verified Achievements
- **GATE 2026 Qualified (CS):** Successfully qualified the Graduate Aptitude Test in Engineering (GATE) in Computer Science and Engineering.
- **Google Cloud “Arcade Legend”:** Achieved “Arcade Legend” status by completing advanced hands-on labs covering cloud infrastructure, serverless computing, and GCP deployment.
- **Algorithmic Problem Solving:** Solved 300+ DSA problems in C++ on LeetCode.

---

## 6. Personal Pursuits

1. **Tactical Chess & Grid Puzzles:** Chess alongside KenKen grids and mental-math challenges for structured calculation and calm focus.
2. **Audio Synthesis & Music Tools:** Browser-synthesized Web Audio engines (powering the portfolio’s interactive piano/chime tones) and personal Python audio utilities such as the local Spotify Mix Builder CLI (`spotipy`, `yt-dlp`, `librosa`, `ffmpeg`).
3. **Physical Books & Analog Notes:** Reading physical paperbacks on mindset, philosophy, and clear thinking as screen-free mental resets.
4. **Hardware & Embedded Tinkering:** Prototyping tangible connected devices with Raspberry Pi 4, Arduino Nano, and ESP8266 microcontrollers.

---

## 7. Portfolio Repository Architecture (`Portfolio-main`)

- **Framework:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide React
- **Single-Source Data Layer (`src/data/`):** `profile.ts`, `experience.ts`, `projects.ts`, `architecture.ts`, `expertise.ts`, `credentials.ts`, `pursuits.ts`, plus automated integrity & privacy tests (`portfolioData.test.ts`).
- **Aesthetic System:** Warm ivory/sand/ink/sage editorial palette (`#FBF9F5`, `#F5F1EB`, `#1C1E1D`, `#476655`), Fraunces + Plus Jakarta Sans + JetBrains Mono typography, Golden Ratio ($\phi \approx 1.618$) rhythm, diffused dusk top-edge card highlights, slow `620ms–860ms` GPU-composited transitions, `6s–8s` ambient breathing cycles, in-browser Web Audio synthesis, and full `prefers-reduced-motion` support.
- **Verification Commands:** `npm run lint` (`tsc --noEmit`), `npm test` (`node --test`), `npm run build` (`vite build`).

---

## 8. Confidentiality & Privacy Guardrails (Strict)

Any public portfolio update, README, post, or AI-generated copy referencing Shreyansh Surana **must strictly observe**:
1. **No Personal PII:** Never publish phone numbers, date of birth, family/parent names, residential addresses, or exam registration/roll numbers in public web pages, metadata, or source code.
2. **No Costipro / BONC Client Secrets:** Never expose internal server/VPS IP addresses, internal database or table names, internal service ports or verification endpoints, `.env` values, credentials, or private repository URLs.
3. **No Invented Metrics:** Do not add unbenchmarked latency figures (e.g., “sub-50ms”, “sub-second”), unverified percentages, or technologies not actually implemented in the referenced system.
4. **GATE 2026 Disclosure Scope:** State simply **“GATE 2026 Qualified (CS)”**—do not publish scorecard rank, marks, or registration ID publicly.
