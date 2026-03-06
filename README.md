<p align="center">
  <img src="https://img.shields.io/badge/Repurpose.AI-v3.3-FFE600?style=for-the-badge&labelColor=0a0f1a" alt="Version" />
</p>

<h1 align="center">🧬 Repurpose.AI</h1>

<p align="center">
  <strong>AI-Powered Conversational Pharma Planning Assistant</strong><br/>
  <em>Discover new therapeutic uses for existing drugs using 18 AI agents, 21 data sources, and 4D composite scoring</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.12-3776AB?style=flat-square&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/FastAPI-0.109-009688?style=flat-square&logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/LangGraph-1.0-FF6F00?style=flat-square&logo=langchain&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Built%20for-EY%20Techathon%206.0-FFE600?style=for-the-badge&labelColor=2d2d2d" />
</p>

---

<table>
<tr>
<td align="center"><strong>18</strong><br/><sub>AI Agents</sub></td>
<td align="center"><strong>21</strong><br/><sub>Data Sources</sub></td>
<td align="center"><strong>8</strong><br/><sub>Workflow Nodes</sub></td>
<td align="center"><strong>4D</strong><br/><sub>Scoring Dimensions</sub></td>
<td align="center"><strong>7</strong><br/><sub>Worker Groups</sub></td>
<td align="center"><strong>11</strong><br/><sub>Pages</sub></td>
</tr>
</table>

---

## 🎯 What It Does

Repurpose.AI is a **chat-first AI assistant** that helps pharmaceutical teams discover new uses for existing drugs. It deploys **18 specialized agents** that query **21 biomedical databases** in parallel — scientific literature, clinical trials, molecular targets, patent landscapes, market intelligence — then scores each opportunity across **4 dimensions** with a two-phase refinement system, and synthesizes actionable insights using Google Gemini.

---

## ✨ Features

| | Feature | Description |
|---|---------|-------------|
| 💬 | **Chat-First AI** | Conversational interface with Master Agent orchestrator and 7 EY Worker Groups |
| 🧠 | **18-Agent Unified Brain** | 15 core agents + 3 EY pipeline wrappers running in parallel via `asyncio.gather()` |
| 📊 | **4D Scoring + Refinement** | Base scoring across 4 dimensions + enhanced refinement layer (±20 cap per dimension) |
| 📄 | **PDF & Excel Reports** | Professional dark-theme PDF reports + multi-sheet Excel exports |
| ⚖️ | **Drug Comparison** | Side-by-side comparison of 2–3 drugs across all scoring dimensions |
| ⚡ | **Real-Time WebSocket** | Live agent progress updates during pipeline execution |
| 🗃️ | **Internal Knowledge (RAG)** | Upload PDFs to build a private knowledge base via ChromaDB vector store |
| 🗄️ | **Report Archival** | All reports auto-archived with metadata, accessible from History page |
| 💾 | **Conversation Persistence** | Chat sessions auto-saved to filesystem, resumable from sidebar |
| 🏥 | **Market Intelligence** | Free market data from WHO, Wikidata, Europe PMC — no paid APIs needed |
| 🔬 | **Patent Landscape** | USPTO PatentsView + FDA Orange Book for IP analysis |
| 🏗️ | **Architecture Visualization** | Interactive system architecture page with animated data flow diagrams |

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              FRONTEND                                       │
│   React 19 · Vite 7 · Tailwind CSS · Zustand · Framer Motion              │
│   Chat │ Dashboard │ Search │ Results │ History │ Compare │ Architecture   │
└───────────────────────────────┬─────────────────────────────────────────────┘
                                │ HTTP / WebSocket
┌───────────────────────────────▼─────────────────────────────────────────────┐
│                              BACKEND                                        │
│   FastAPI · LangGraph 1.0 · Pydantic 2 · Python 3.12                      │
│                                                                             │
│   ┌─ Chat Interface ──────────────────────────────────────────────────┐    │
│   │  Master Agent → Intent Classification → 7 EY Worker Groups       │    │
│   └──────────────────────────────┬────────────────────────────────────┘    │
│                                  │ (report_generation intent)              │
│   ┌─ LangGraph Pipeline (8 Nodes) ──────────────────────────────────┐    │
│   │                                                                   │    │
│   │  ① Initialize ──→ ② 18 Agents (parallel) ──→ ③ Aggregate        │    │
│   │       ──→ ④ Score (4D) ──→ ⑤ Comparatives ──→ ⑥ Refine (±20)   │    │
│   │       ──→ ⑦ LLM Synthesis ──→ ⑧ Finalize                        │    │
│   │                                                                   │    │
│   │  ┌─────────────────── Unified Brain ──────────────────────┐      │    │
│   │  │  15 Core Agents + 3 EY Pipeline Wrappers = 18 Total   │      │    │
│   │  │  → 21 Biomedical Data Sources queried concurrently     │      │    │
│   │  └────────────────────────────────────────────────────────┘      │    │
│   └───────────────────────────────────────────────────────────────────┘    │
│                                                                             │
│   ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│   │  Cache   │ │  Market  │ │ ChromaDB │ │  PDF/XLS │ │ Archive  │       │
│   │ Manager  │ │ Analyzer │ │  (RAG)   │ │  Export  │ │ Manager  │       │
│   └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
└─────────────────────────────────────────────────────────────────────────────┘
                                │
┌───────────────────────────────▼─────────────────────────────────────────────┐
│                         21 DATA SOURCES                                     │
│  PubMed · ClinicalTrials.gov · ChEMBL · OpenTargets · UniProt · KEGG      │
│  OpenFDA · DailyMed · Orange Book · RxNorm · DrugBank · Semantic Scholar   │
│  WHO GHO · Wikidata · Europe PMC · IQVIA · EXIM · USPTO · Web Intel · RAG │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 📚 21 Data Sources

| Category | Source | Agent | Coverage |
|----------|--------|-------|----------|
| **📖 Literature & Research** | PubMed (NCBI) | LiteratureAgent | 35M+ scientific articles |
| | Semantic Scholar | SemanticScholarAgent | Academic citation network |
| | Europe PMC | LiteratureAgent | European biomedical literature |
| **🏥 Clinical & Regulatory** | ClinicalTrials.gov | ClinicalTrialsAgent | 450K+ clinical studies |
| | OpenFDA | OpenFDAAgent | Drug safety & adverse events |
| | DailyMed | DailyMedAgent | Drug labels & SPL data |
| | FDA Orange Book | OrangeBookAgent | Approvals, patents, exclusivity |
| | RxNorm | RxNormAgent | Drug nomenclature mapping |
| **🔬 Targets & Pathways** | OpenTargets | OpenTargetsAgent | Target-disease associations |
| | ChEMBL | BioactivityAgent | 2M+ bioactivity assays |
| | KEGG | KEGGAgent | Biological pathways |
| | UniProt | UniProtAgent | Protein function data |
| | DrugBank | DrugBankAgent | Comprehensive drug database |
| **📈 Market & Epidemiology** | IQVIA Market Data | IQVIAPipelineAgent | Market sizing across 14 therapeutic areas |
| | WHO GHO | IQVIAPipelineAgent | Disease burden, DALYs, mortality |
| | Wikidata SPARQL | IQVIAPipelineAgent | Global prevalence & epidemiology |
| | WHO Essential Medicines | WHOAgent | Global treatment priorities |
| | EXIM Trade Data | EXIMPipelineAgent | Import/export & supply chain |
| **⚖️ Patents & IP** | USPTO PatentsView | PatentAgent | Patent landscape analysis |
| **🌐 Intelligence & Knowledge** | Web Intelligence | WebIntelligencePipelineAgent | Web search, guidelines, RWE |
| | Internal R&D | InternalAgent | ChromaDB vector store (RAG) |

---

## 🤖 18 Agents → 7 Worker Groups

The frontend displays **7 logical EY Worker Agent Groups** that map to **18 individual agents**:

| # | Worker Group | Agents | Purpose |
|---|-------------|--------|---------|
| 1 | **IQVIA Insights** | IQVIAPipelineAgent | Market size, CAGR, competitor analysis, commercial viability |
| 2 | **EXIM Trade** | EXIMPipelineAgent | Import-export trade data, supply chain, geographic arbitrage |
| 3 | **Patent Landscape** | PatentAgent, OrangeBookAgent | USPTO filings, expiry timelines, FTO risk, biosimilar windows |
| 4 | **Clinical Trials** | ClinicalTrialsAgent, OpenFDAAgent, DailyMedAgent, RxNormAgent | Clinical pipeline, FDA data, drug labeling, nomenclature |
| 5 | **Internal Knowledge** | InternalAgent | Uploaded PDFs, proprietary knowledge base (ChromaDB RAG) |
| 6 | **Web Intelligence** | LiteratureAgent, SemanticScholarAgent, OpenTargetsAgent, BioactivityAgent, KEGGAgent, UniProtAgent, WHOAgent, DrugBankAgent, WebIntelligencePipelineAgent | Literature, targets, pathways, proteins, guidelines, publications |
| 7 | **Report Generator** | ReportGenerator | Comprehensive PDF/Excel reports with scoring and analysis |

---

## 🔄 LangGraph Workflow (8 Nodes)

| Node | Name | Description |
|------|------|-------------|
| ① | `initialize_search` | Set up AgentState, initialize 18-agent progress tracking |
| ② | `run_agents_parallel` | Execute all 18 agents concurrently via `asyncio.gather()` |
| ③ | `aggregate_evidence` | Combine evidence items, deduplicate by indication |
| ④ | `score_evidence` | Base 4D scoring (Sci 40% · Mkt 25% · Comp 20% · Feas 15%) |
| ⑤ | `analyze_comparatives` | Compare vs standard of care, extract scientific details, market segments |
| ⑥ | `refine_scores` | Adjust scores using enhanced data (±20 cap per dimension) |
| ⑦ | `synthesize_results` | Generate AI summary with Gemini LLM (Ollama fallback) |
| ⑧ | `finalize_results` | Add metadata, log execution time, prepare response |

---

## 📊 4D Composite Scoring

### Dimension Weights

| Dimension | Weight | Key Factors |
|-----------|--------|-------------|
| 🔬 **Scientific Evidence** | 40% | Evidence quantity, source diversity, clinical phase, quality, mechanistic support |
| 📈 **Market Opportunity** | 25% | Market size, CAGR, unmet need, pricing potential |
| 🏆 **Competitive Landscape** | 20% | Competitor count, approved drugs, big pharma activity, differentiation |
| ⚙️ **Development Feasibility** | 15% | Safety data, regulatory pathway, patent status, orphan drug potential |

### Score Refinement Layer

The platform uses **two-phase scoring** for higher accuracy:

```
Phase 1: Base Score (from evidence & market data)
    ↓
Phase 2: Refinement (±20 cap per dimension)
    │
    ├── Binding affinity & selectivity
    ├── Pathway relevance
    ├── Publication quality
    ├── Biomarker availability
    ├── Safety advantages vs standard of care
    └── Segment-specific competition
    ↓
Final Refined Score (can shift overall by ~20 points)
```

### Confidence Levels

| Level | Score Range |
|-------|-------------|
| 🟢 Very High | 85–100 |
| 🟢 High | 70–84 |
| 🟡 Moderate | 50–69 |
| 🟠 Low | 30–49 |
| 🔴 Very Low | 0–29 |

---

## 🚀 Quick Start

### Prerequisites

- Python 3.10+ (3.12 recommended)
- Node.js 18+
- Google Gemini API key → [Get free key](https://aistudio.google.com/app/apikey)

### Backend Setup

```bash
cd backend
python -m venv venv

# Activate virtual environment
source venv/bin/activate        # macOS/Linux
venv\Scripts\activate           # Windows (CMD)
venv\Scripts\Activate.ps1       # Windows (PowerShell)

pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env → set GEMINI_API_KEY=your_key_here

# Install Playwright for PDF generation
playwright install chromium

# Start server
python -m uvicorn app.main:app --reload --port 8000
```

> **Windows note:** Use `python -m uvicorn` instead of bare `uvicorn` to avoid global package conflicts.

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Access Points

| Service | URL |
|---------|-----|
| 💬 Chat (primary) | http://localhost:5173/chat |
| 📊 Dashboard | http://localhost:5173/dashboard |
| 🔍 Drug Search | http://localhost:5173/search |
| 📖 API Docs | http://localhost:8000/docs |
| ❤️ Health Check | http://localhost:8000/health |

---

## 📱 Pages & Interface

| Page | Route | Description |
|------|-------|-------------|
| **Chat** | `/chat` | Primary interface — conversational AI with Master Agent, 10 welcome suggestions, conversation sidebar |
| **Dashboard** | `/dashboard` | Overview with stats, recent searches, quick actions |
| **Search** | `/search` | Traditional drug search with 7 Worker Agent groups (expandable to 18 sources) |
| **Results** | `/results/:drug` | Detailed results with 4D scores, evidence breakdown, opportunity cards |
| **History** | `/history` | Search history + Archived Reports tab with downloads |
| **Saved** | `/saved` | Bookmarked opportunities for later review |
| **Compare** | `/compare` | Side-by-side drug comparison (2–3 drugs) |
| **Settings** | `/settings` | User preferences, cache management, theme options |
| **Integrations** | `/integrations` | Data source configuration and API key management |
| **Architecture** | `/architecture` | Interactive system architecture with animated diagrams |
| **Login** | `/login` | Authentication page |

---

## 🔌 API Reference

### Search & Chat

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/search` | Execute full 18-agent pipeline for a drug |
| `GET` | `/api/search/status/{session_id}` | Get search progress |
| `POST` | `/api/chat/message` | Send message to Master Agent |
| `GET` | `/api/chat/conversations` | List saved conversations |
| `GET` | `/api/chat/conversations/{id}` | Load a conversation |
| `DELETE` | `/api/chat/conversations/{id}` | Delete a conversation |

### Export & Reports

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/export/pdf` | Generate full PDF report |
| `POST` | `/api/export/opportunity-pdf` | Generate single-opportunity mini report |
| `POST` | `/api/export/excel` | Generate multi-sheet Excel export |
| `POST` | `/api/export/json` | Export raw JSON data |
| `GET` | `/api/reports` | List archived reports |
| `GET` | `/api/reports/{id}/download` | Download archived report |

### Analysis & Data

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/compare` | Compare 2–3 drugs |
| `POST` | `/api/market/analyze` | Market landscape analysis |
| `GET` | `/api/market/competitors/{indication}` | Competitor tracking |
| `POST` | `/api/files/upload` | Upload PDF to knowledge base |
| `POST` | `/api/knowledge/query` | Query internal knowledge (RAG) |
| `GET` | `/api/integrations` | List all data sources |

### WebSocket

```javascript
// Real-time agent progress during pipeline execution
const ws = new WebSocket(`ws://localhost:8000/ws/${sessionId}`);
ws.onmessage = (event) => {
  const { type, agent, status, progress } = JSON.parse(event.data);
  // type: "agent_progress" | "workflow_status" | "complete" | "error"
};
```

---

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google Gemini API key | **Yes** |
| `LENS_API_KEY` | Lens.org for enhanced patent search | No |
| `PATENTSVIEW_API_KEY` | USPTO PatentsView (free, basic access works without) | No |
| `OLLAMA_BASE_URL` | Local Ollama URL for LLM fallback (default: `http://localhost:11434`) | No |
| `USE_MONGODB` | Use MongoDB instead of JSON cache (default: `false`) | No |
| `ENVIRONMENT` | `development` / `production` | No |
| `LOG_LEVEL` | `INFO` / `DEBUG` / `WARNING` | No |
| `CACHE_TTL` | Cache TTL in seconds (default: 604800 = 7 days) | No |

---

## 📁 Project Structure

```
drug-repurposing-platform/
├── backend/
│   ├── app/
│   │   ├── agents/              # 18 specialized agents (15 core + 3 EY wrappers)
│   │   │   ├── base_agent.py    # Abstract base class
│   │   │   ├── master_agent.py  # Chat orchestrator with intent classification
│   │   │   ├── iqvia_pipeline_agent.py   # EY wrapper: market data
│   │   │   ├── exim_pipeline_agent.py    # EY wrapper: trade data
│   │   │   ├── web_intelligence_pipeline_agent.py  # EY wrapper: web intel
│   │   │   └── ...              # 15 core agents
│   │   ├── api/routes/          # 12 route modules, 48 endpoints
│   │   ├── archive/             # Report archival system
│   │   ├── cache/               # Caching with 7-day TTL
│   │   ├── chat/                # Conversation persistence
│   │   ├── decision/            # Rules engine (whitespace, biosimilar, etc.)
│   │   ├── graph/               # LangGraph workflow (8 nodes)
│   │   │   ├── workflow.py      # Workflow definition
│   │   │   ├── nodes.py         # Node implementations
│   │   │   └── state.py         # AgentState TypedDict
│   │   ├── llm/                 # LLM integration (Gemini + Ollama fallback)
│   │   ├── market/              # Market analysis, segment analyzer, competitor tracker
│   │   ├── models/              # Pydantic schemas
│   │   ├── scoring/             # 4D scoring + refinement
│   │   │   ├── composite_scorer.py   # Base 4D scoring
│   │   │   ├── score_refiner.py      # Refinement layer (±20 cap)
│   │   │   ├── comparative_analyzer.py
│   │   │   └── scientific_extractor.py
│   │   ├── utils/               # PDF/Excel generation, response formatting
│   │   └── vector_store/        # ChromaDB for RAG
│   ├── data/
│   │   ├── cache/               # Cached search results
│   │   ├── conversations/       # Persisted chat sessions
│   │   ├── internal_docs/       # 6 pre-loaded knowledge docs
│   │   ├── reports/             # Archived PDF/Excel reports
│   │   └── vector_db/           # ChromaDB vector store
│   ├── templates/pdf/           # Jinja2 PDF templates (dark theme)
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── architecture/    # Architecture page sections
│   │   │   ├── chat/            # Chat UI (MessageBubble, TableRenderer, ChartRenderer)
│   │   │   ├── layout/          # Sidebar, TopBar
│   │   │   ├── results/         # Results display components
│   │   │   ├── search/          # SearchProgress with 7 Worker Groups
│   │   │   └── visualizations/  # Charts, graphs, evidence visualization
│   │   ├── pages/               # 11 page components
│   │   ├── hooks/               # Custom React hooks
│   │   ├── services/            # API client (Axios)
│   │   ├── store/               # Zustand global state
│   │   └── utils/               # Constants, helpers
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🛠️ Tech Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2 | UI framework |
| Vite | 7.2 | Build tool |
| Tailwind CSS | 3.4 | Utility-first styling |
| Zustand | 5.0 | State management |
| Framer Motion | 12.31 | Animations |
| Recharts | 3.6 | Data visualization |
| React Force Graph 2D | 1.29 | Evidence graph visualization |
| Axios | 1.13 | HTTP client |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| FastAPI | 0.109 | Async web framework |
| LangGraph | 1.0 | Agent orchestration |
| Python | 3.12 | Runtime |
| Pydantic | 2.7+ | Data validation |
| Playwright | 1.40 | PDF generation |
| Jinja2 | 3.1 | PDF templates |
| OpenPyXL | 3.1+ | Excel export |

### AI / ML

| Technology | Purpose |
|------------|---------|
| Google Gemini | Primary LLM for synthesis |
| Ollama | Local LLM fallback |
| ChromaDB | Vector store for RAG |
| Sentence Transformers | Document embeddings |

---

## 🧪 Demo Drugs

Optimized data available for these compounds:

| Drug | Original Use | Repurposing Opportunities |
|------|--------------|---------------------------|
| **Metformin** | Type 2 Diabetes | Cancer prevention, longevity, neuroprotection |
| **Aspirin** | Pain / Anti-inflammatory | Colorectal cancer prevention |
| **Ibuprofen** | Pain / Inflammation | Alzheimer's, Parkinson's |
| **Sildenafil** | Erectile Dysfunction | Pulmonary hypertension |
| **Thalidomide** | Morning Sickness | Multiple myeloma |
| **Rapamycin** | Immunosuppressant | Longevity, anti-aging |

---

## ⚡ Performance

| Metric | Value |
|--------|-------|
| Full pipeline execution | 20–40 seconds |
| Parallel agents | 18 concurrent |
| Evidence items per search | 100–400 |
| Cache hit response | < 100ms |
| Market coverage | 50+ therapeutic areas |
| Medical abbreviations | 60+ (T2DM, NSCLC, RA, etc.) |
| Indication matching | Fuzzy (Jaccard ≥ 50%) |

---

## 📅 Version History

| Version | Date | Highlights |
|---------|------|------------|
| **v3.3** | Mar 2026 | Architecture page, system overview diagrams, settings & data routes, drug comparison |
| **v3.2** | Feb 2026 | Unified brain polish, comparison UI, UX improvements |
| **v3.1** | Feb 2026 | 18-agent unified brain (3 EY wrappers), report archival, Excel export, conversation persistence |
| **v3.0** | Feb 2026 | Chat-first AI transformation, Master Agent, 7 EY Worker Groups |
| **v2.0** | Feb 2026 | 15 agents, 4D composite scoring, free market data |
| **v1.0** | Jan 2026 | Initial release with 5 agents |

---

## 🙏 Acknowledgments

- **Google Gemini** — AI synthesis and natural language generation
- **NCBI / PubMed** — Scientific literature access
- **EBI / ChEMBL** — Bioactivity data
- **ClinicalTrials.gov** — Clinical trial registry
- **WHO** — Global Health Observatory & Essential Medicines
- **Wikidata** — Open epidemiology and prevalence data
- **Europe PMC** — European biomedical literature
- **USPTO PatentsView** — Patent landscape data
- **OpenTargets** — Target-disease association platform

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

<p align="center">
  <img src="https://img.shields.io/badge/Built%20for-EY%20Techathon%206.0-FFE600?style=for-the-badge&labelColor=0a0f1a" />
  <br/><br/>
  <strong>Repurpose.AI v3.3</strong> — 18 Agents · 21 Data Sources · 4D Scoring · Chat-First AI
</p>
