# Repurpose.AI — Complete Technical Documentation

> **Version 3.3** · Built for EY Techathon 6.0 · Last updated: March 5, 2026

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [System Architecture](#2-system-architecture)
3. [Conversational AI Architecture (EY Techathon)](#3-conversational-ai-architecture)
4. [Technology Stack](#4-technology-stack)
5. [Multi-Agent System](#5-multi-agent-system)
6. [4D Composite Scoring System](#6-4d-composite-scoring-system)
7. [Free Market Data Integration](#7-free-market-data-integration)
8. [Smart Indication Matching](#8-smart-indication-matching)
9. [Workflow Orchestration](#9-workflow-orchestration)
10. [Decision Rules Engine](#10-decision-rules-engine)
11. [Validation & Evaluation Strategy](#11-validation--evaluation-strategy)
12. [API Reference](#12-api-reference)
13. [Frontend Architecture](#13-frontend-architecture)
14. [UX Features](#14-ux-features)
15. [Caching Strategy & Additional Sections](#15-21-additional-sections)
16. [EY Techathon Enhancements](#22-ey-techathon-enhancements)

---

## 1. Executive Summary

### What is the Drug Repurposing Platform?

**Repurpose.AI** is an AI-powered conversational pharma planning assistant that identifies new therapeutic uses for existing drugs. Built for the **EY Techathon 6.0**, it features a **Master Agent orchestrator** that interprets open-ended strategic questions, routes them to **7 specialized worker agent groups** (backed by 18 unified pipeline agents querying 21 biomedical data sources), and returns rich responses with tables, charts, and downloadable PDF/Excel reports — all within a chat-first interface with drug comparison, architecture visualization, regulatory pathway advisory, conversation persistence, and report archival.

### Key Capabilities

- **Conversational AI Interface**: Chat-first design with Master Agent interpreting strategic pharma questions
- **7 EY Worker Agent Groups**: IQVIA Insights, EXIM Trade, Patent Landscape, Clinical Trials, Internal Knowledge, Web Intelligence, Report Generator
- **18-Agent Unified Pipeline**: 15 core agents + 3 EY wrappers (IQVIA, EXIM, Web Intel) — one brain for both Search and Chat
- **4D Composite Scoring**: Scientific Evidence (40%), Market Opportunity (25%), Competitive Landscape (20%), Development Feasibility (15%)
- **Score Refinement**: Enhanced scoring with comparative, scientific, and market segment data (+/-20 per dimension)
- **Decision Rules Engine**: Whitespace detection, biosimilar opportunity flags, geographic arbitrage, unmet need analysis
- **USPTO Patent Landscape**: PatentsView API for patent expiry, FTO risk, competitive filing analysis
- **EXIM Trade Intelligence**: Import/export volume analysis, sourcing insights, geographic opportunity mapping
- **Internal Knowledge RAG**: PDF upload, ChromaDB vector storage, context-aware summarization
- **Free Market Data**: WHO GHO, Wikidata SPARQL, Europe PMC integration (no paid APIs required)
- **Smart Indication Matching**: 60+ medical abbreviations, fuzzy matching, 50+ therapeutic areas
- **Rich Chat Responses**: Inline tables, bar/radar charts, PDF download links, suggested follow-up queries
- **Professional Reports**: Dark-themed PDF + multi-sheet Excel export with comparative analysis, scientific details, and visualizations
- **Report Archival**: All generated reports (PDF/Excel) auto-archived with metadata for later retrieval
- **Conversation Persistence**: Chat sessions saved to filesystem, loadable across browser sessions
- **10 Synthetic Welcome Queries**: Pre-built strategic pharma questions for guided exploration
- **6 Internal Documents**: Pre-loaded cardiovascular, biosimilar, API sourcing, oncology, respiratory, and CNS reports for RAG
- **Real-Time Progress**: WebSocket-based live agent activity indicators with 7 EY Worker Agent groups
- **Drug Comparison**: Compare 2-3 drugs side-by-side with overlapping indications and AI-generated summary
- **Regulatory Pathway Advisor**: FDA pathway recommendations (505(b)(2), Fast Track, Orphan Drug, Breakthrough)
- **Strategic Brief**: Executive GO/INVESTIGATE/NO-GO recommendation with timeline and cost estimates
- **Command Palette (Ctrl+K)**: Global keyboard-driven navigation and search across the platform
- **Keyboard Shortcuts**: 7 global shortcuts for power-user navigation
- **Onboarding Tour**: 5-step interactive walkthrough for first-time users
- **Notification System**: Toast notifications + persistent notification center with bell icon
- **Evidence Graph**: Interactive SVG network visualization of drug-indication-evidence relationships
- **Architecture Visualization**: Dedicated page with 6 animated sections showcasing system design
- **Authentication**: JWT-based user registration and login system
- **Dark/Light Theme**: Toggleable theme with persistent preference

### Business Value

| Metric                   | Traditional Research | With Platform   |
| ------------------------ | -------------------- | --------------- |
| Time to Initial Analysis | Days to Weeks        | 15-30 seconds   |
| Data Sources Searched    | 1-2 manually         | 21 automatically |
| Evidence Items Processed | Dozens               | Hundreds        |
| Market Analysis          | Expensive consultants| Free built-in   |
| Consistency              | Variable             | Standardized    |

### Problem-to-Solution Traceability

| Pharma Pain Point | System Component | Output | Business Value |
|-------------------|------------------|--------|----------------|
| Manual literature review is slow | Literature Agent + Semantic Scholar | Automated search across 35M+ articles | 90% reduction in screening time |
| Clinical trial data is fragmented | Clinical Trials Agent | Unified view of 450K+ trials | Real-time awareness |
| Bioactivity data requires expertise | Bioactivity Agent (ChEMBL) | Pre-processed target/activity data | Accessible insights |
| Market analysis is expensive | Free Market Data Agent | WHO GHO, Wikidata, built-in estimates | No paid API required |
| Competition tracking is manual | OpenTargets + Competition Scoring | Automated landscape analysis | Strategic positioning |
| Evidence synthesis is complex | 4D Composite Scorer + Gemini | AI-generated analysis with scores | Objective prioritization |

---

## 2. System Architecture

### High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              FRONTEND (React + Vite)                         │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐│
│  │ Chat │ │Dashbd│ │Search│ │Reslts│ │Histy │ │Compar│ │Archit│ │Login ││
│  │(dflt)│ │      │ │      │ │      │ │      │ │      │ │ecture│ │      ││
│  └──┬───┘ └──┬───┘ └──┬───┘ └──┬───┘ └──┬───┘ └──┬───┘ └──┬───┘ └──┬───┘│
│       │             │              │                 │                │       │
│       └─────────────┴──────────────┴─────────────────┴────────────────┘       │
│                                │                                              │
│                    ┌───────────┴───────────┐                                 │
│                    │    Zustand Store      │                                 │
│                    │  (Global State Mgmt)  │                                 │
│                    └───────────┬───────────┘                                 │
│                                │                                              │
│              ┌─────────────────┼─────────────────┐                           │
│              │                 │                 │                           │
│         ┌────┴────┐     ┌──────┴──────┐   ┌─────┴─────┐                     │
│         │ API.js  │     │ WebSocket   │   │ Config    │                     │
│         │ (Axios) │     │   Hook      │   │           │                     │
│         └────┬────┘     └──────┬──────┘   └───────────┘                     │
└──────────────┼─────────────────┼────────────────────────────────────────────┘
               │                 │
               │   HTTP/REST     │  WebSocket
               ▼                 ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           BACKEND (FastAPI + LangGraph)                      │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                         API Layer (FastAPI)                          │    │
│  │  ┌────────┐┌────────┐┌────────┐┌────────┐┌────────┐┌────────┐┌────────┐┌──┐│
│  │  │/api/   ││/api/   ││/api/   ││/api/   ││/api/   ││/api/   ││/api/   ││ws││
│  │  │chat    ││search  ││export  ││reports ││compare ││drug-   ││auth    ││  ││
│  │  │        ││        ││        ││        ││        ││info    ││        ││  ││
│  │  └───┬────┘└───┬────┘└───┬────┘└───┬────┘└───┬────┘└───┬────┘└───┬────┘└┬─┘│
│  └──────┼─────────┼─────────┼─────────┼─────────┼─────────┼─────────┼──────┘  │
│            │                │                │               │               │
│            ▼                │                │               │               │
│  ┌─────────────────────┐    │                │               │               │
│  │   Cache Manager     │◄───┴────────────────┴───────────────┘               │
│  │ (JSON File-based)   │                                                     │
│  └─────────┬───────────┘                                                     │
│            │ Cache Miss                                                      │
│            ▼                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                 LangGraph Workflow Engine (8 Nodes)                  │    │
│  │                                                                      │    │
│  │   ┌──────────┐    ┌─────────────────┐    ┌───────────────────┐      │    │
│  │   │Initialize│───▶│ Run 18 Agents   │───▶│ Aggregate Evidence│      │    │
│  │   │  Search  │    │   (Parallel)    │    │                   │      │    │
│  │   └──────────┘    └─────────────────┘    └─────────┬─────────┘      │    │
│  │                                                    │                 │    │
│  │                                                    ▼                 │    │
│  │   ┌─────────────────┐    ┌─────────────────┐    ┌───────────────┐  │    │
│  │   │ 4D Composite    │───▶│  Comparatives   │───▶│ Refine Scores │  │    │
│  │   │  Scoring (Base) │    │  (SOC analysis) │    │  (±20 cap)    │  │    │
│  │   └─────────────────┘    └─────────────────┘    └───────┬───────┘  │    │
│  │                                                         │           │    │
│  │                                                         ▼           │    │
│  │                   ┌─────────────────┐    ┌───────────────────┐      │    │
│  │                   │Synthesize (LLM) │───▶│ Finalize Results  │      │    │
│  │                   │Gemini / Ollama  │    │                   │      │    │
│  │                   └─────────────────┘    └───────────────────┘      │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    18-Agent Unified Multi-Source System              │    │
│  │                                                                      │    │
│  │  TIER 1 - Core Agents                                               │    │
│  │   ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐       │    │
│  │   │ Literature │ │ Clinical   │ │Bioactivity │ │   Patent   │       │    │
│  │   │   Agent    │ │ Trials     │ │   Agent    │ │   Agent    │       │    │
│  │   │  (PubMed)  │ │   Agent    │ │  (ChEMBL)  │ │  (USPTO)   │       │    │
│  │   └────────────┘ └────────────┘ └────────────┘ └────────────┘       │    │
│  │                                                                      │    │
│  │  TIER 2 - Regulatory & Targets                                      │    │
│  │   ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐       │    │
│  │   │  OpenFDA   │ │ OpenTargets│ │  Semantic  │ │  Internal  │       │    │
│  │   │   Agent    │ │   Agent    │ │  Scholar   │ │   Agent    │       │    │
│  │   └────────────┘ └────────────┘ └────────────┘ └────────────┘       │    │
│  │                                                                      │    │
│  │  TIER 3 - Drug Information                                          │    │
│  │   ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐       │    │
│  │   │  DailyMed  │ │    KEGG    │ │  UniProt   │ │Orange Book │       │    │
│  │   │   Agent    │ │   Agent    │ │   Agent    │ │   Agent    │       │    │
│  │   └────────────┘ └────────────┘ └────────────┘ └────────────┘       │    │
│  │                                                                      │    │
│  │  TIER 4 - Nomenclature & Market                                     │    │
│  │   ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐       │    │
│  │   │   RxNorm   │ │    WHO     │ │  DrugBank  │ │Market Data │       │    │
│  │   │   Agent    │ │   Agent    │ │   Agent    │ │   Agent    │       │    │
│  │   └────────────┘ └────────────┘ └────────────┘ └────────────┘       │    │
│  │                                                                      │    │
│  │  TIER 5 - EY Pipeline Wrappers (Unified Brain)                      │    │
│  │   ┌────────────┐ ┌────────────┐ ┌────────────┐                      │    │
│  │   │   IQVIA    │ │   EXIM     │ │  Web Intel │                      │    │
│  │   │ Pipeline   │ │ Pipeline   │ │  Pipeline  │                      │    │
│  │   │  Agent     │ │  Agent     │ │   Agent    │                      │    │
│  │   └────────────┘ └────────────┘ └────────────┘                      │    │
│  │                                                                      │    │
│  │  CHAT AGENTS (Orchestration Layer)                                   │    │
│  │   ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐       │    │
│  │   │  Master    │ │   EXIM     │ │    Web     │ │   File     │       │    │
│  │   │  Agent     │ │  Trade     │ │Intelligence│ │  Upload    │       │    │
│  │   │(Orchestr.) │ │  Agent     │ │   Agent    │ │  Agent     │       │    │
│  │   └────────────┘ └────────────┘ └────────────┘ └────────────┘       │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                        Support Services                              │    │
│  │   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │    │
│  │   │ LLM Factory  │  │ 4D Composite │  │ Market Data  │              │    │
│  │   │(Gemini/Ollama│  │   Scorer     │  │  Analyzer    │              │    │
│  │   └──────────────┘  └──────────────┘  └──────────────┘              │    │
│  │   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │    │
│  │   │   Report     │  │ Conversation │  │    Excel     │              │    │
│  │   │  Archival    │  │  Persistence │  │  Generator   │              │    │
│  │   └──────────────┘  └──────────────┘  └──────────────┘              │    │
│  │   ┌──────────────┐  ┌──────────────┐                               │    │
│  │   │ Regulatory   │  │    Auth      │                               │    │
│  │   │   Advisor    │  │  (JWT/Users) │                               │    │
│  │   └──────────────┘  └──────────────┘                               │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         External Data Sources                                │
│                                                                              │
│   ┌───────────┐  ┌────────────────┐  ┌──────────┐  ┌───────────────────┐    │
│   │  PubMed   │  │ClinicalTrials  │  │  ChEMBL  │  │ USPTO PatentsView │    │
│   │  (NCBI)   │  │    .gov        │  │  (EBI)   │  │   (Free, No Key)  │    │
│   └───────────┘  └────────────────┘  └──────────┘  └───────────────────┘    │
│                                                                              │
│   ┌───────────┐  ┌────────────────┐  ┌──────────┐  ┌───────────────────┐    │
│   │  OpenFDA  │  │  OpenTargets   │  │   KEGG   │  │    UniProt        │    │
│   └───────────┘  └────────────────┘  └──────────┘  └───────────────────┘    │
│                                                                              │
│   ┌───────────┐  ┌────────────────┐  ┌──────────┐  ┌───────────────────┐    │
│   │  WHO GHO  │  │    Wikidata    │  │Europe PMC│  │  Semantic Scholar │    │
│   │  (FREE)   │  │   (FREE)       │  │  (FREE)  │  │                   │    │
│   └───────────┘  └────────────────┘  └──────────┘  └───────────────────┘    │
│                                                                              │
│   ┌───────────┐  ┌────────────────┐  ┌──────────┐  ┌───────────────────┐    │
│   │  DailyMed │  │  Orange Book   │  │  RxNorm  │  │    DrugBank       │    │
│   └───────────┘  └────────────────┘  └──────────┘  └───────────────────┘    │
│                                                                              │
│   ┌───────────┐  ┌────────────────┐  ┌──────────┐                           │
│   │IQVIA(WHO) │  │  EXIM Trade    │  │Web Intel │                           │
│   └───────────┘  └────────────────┘  └──────────┘                           │
│                                                                              │
│   21 Data Sources · 35M+ Articles · 450K+ Trials · 2M+ Compounds · 12M+ Patents │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component              | Responsibility                                      |
| ---------------------- | --------------------------------------------------- |
| **Frontend**           | User interface, state management, real-time updates |
| **API Layer**          | Request routing, validation, response formatting    |
| **Cache Manager**      | Result caching with TTL management                  |
| **Workflow Engine**    | Orchestrates agent execution and data processing    |
| **18-Agent System**    | Parallel data collection from biomedical + market + trade sources |
| **4D Composite Scorer**| Ranks indications across 4 dimensions               |
| **Market Data Agent**  | Free epidemiology data from WHO, Wikidata, Europe PMC|
| **LLM Factory**        | AI synthesis with provider fallback                 |
| **Regulatory Advisor** | FDA pathway recommendations (505(b)(2), Fast Track, Orphan) |
| **Auth System**        | JWT authentication, user registration and login     |

---

## 3. Conversational AI Architecture

### Architecture Transformation

```
BEFORE (v2.x):   Drug Name → Fixed 15-Agent Pipeline → Dashboard
AFTER  (v3.0):   Chat Query → Master Agent → Worker Agents → Rich Chat Response
                                           ↘ (can still trigger full pipeline for deep analysis)
AFTER  (v3.1):   Unified Brain — both Search and Chat share same 18-agent pipeline
                  Chat can trigger full pipeline + generate reports inline
```

The platform was transformed from a search-only tool into a **chat-first conversational assistant**. The 18-agent unified workflow becomes one of the tools the Master Agent can invoke. For simple queries (market data, patent lookup), the Master Agent calls individual agents directly. For "analyze drug X", it triggers the full LangGraph pipeline. The **Unified Brain Architecture** ensures both Search and Chat share the same 18-agent pipeline.

### Master Agent (Conversation Orchestrator)

The Master Agent (`backend/app/agents/master_agent.py`) is the central intelligence that interprets user queries, plans agent routing, and synthesizes responses.

```
┌─────────────────────────────────────────────────────────────────┐
│                    Master Agent Flow                              │
│                                                                  │
│   User Query                                                     │
│       │                                                         │
│       ▼                                                         │
│   ┌───────────────┐                                              │
│   │  LLM Intent   │  Classify: drug_analysis, market_query,     │
│   │ Classification│  patent_lookup, exim_data, clinical_trials,  │
│   │  (Gemini)     │  web_search, file_summary, general, clarify │
│   └───────┬───────┘                                              │
│           │                                                      │
│           ▼                                                      │
│   ┌───────────────┐                                              │
│   │ Entity Extract│  Drug names, indications, regions, periods   │
│   └───────┬───────┘                                              │
│           │                                                      │
│           ▼                                                      │
│   ┌───────────────┐                                              │
│   │ Agent Router  │  Select relevant agents (parallel/sequential)│
│   └───────┬───────┘                                              │
│           │                                                      │
│     ┌─────┼─────┬──────┬──────┬──────┬──────┐                   │
│     ▼     ▼     ▼      ▼      ▼      ▼      ▼                   │
│   IQVIA  EXIM  Patent Clinical Internal Web  Pipeline            │
│                                                                  │
│     └─────┴─────┴──────┴──────┴──────┴──────┘                   │
│           │                                                      │
│           ▼                                                      │
│   ┌───────────────┐                                              │
│   │   Response    │  Markdown + Tables + Charts + PDF Links      │
│   │  Formatter    │  + Suggested Follow-up Queries               │
│   └───────────────┘                                              │
└─────────────────────────────────────────────────────────────────┘
```

### 7 EY Worker Agent Groups

All 18 agents are organized into 7 logical groups matching EY's required agent taxonomy. Each group now has pipeline-integrated agents that run in both Search and Chat modes:

| EY Agent Group | Internal Agents | Data Sources | Key Outputs |
|----------------|----------------|--------------|-------------|
| **IQVIA Insights** | MarketDataAgent, MarketAnalyzer, MarketSegmentAnalyzer, **IQVIAPipelineAgent** | WHO GHO, Wikidata, built-in estimates | Market size, CAGR, patient populations, unmet need scores |
| **EXIM Trade** | EXIMAgent, **EXIMPipelineAgent** | Mock data (UN Comtrade patterns) | Import/export volumes, top countries, YoY trends, sourcing insights |
| **Patent Landscape** | PatentAgent (USPTO), OrangeBookAgent | USPTO PatentsView API, FDA Orange Book | Patent filings, expiry timelines, FTO risk, competitive filers |
| **Clinical Trials** | ClinicalTrialsAgent, OpenFDAAgent, DailyMedAgent, RxNormAgent | ClinicalTrials.gov, FDA, NLM | Active trials, phase distribution, adverse events, drug labels |
| **Internal Knowledge** | InternalAgent, FileUploadAgent | ChromaDB vector store (6 pre-loaded docs + uploads) | Document summaries, relevant excerpts, context-aware Q&A |
| **Web Intelligence** | WebIntelligenceAgent, LiteratureAgent, SemanticScholarAgent, **WebIntelligencePipelineAgent** | PubMed, Semantic Scholar, web search | Guidelines, news, publications, real-world evidence |
| **Report Generator** | PDF Generator (Playwright), Excel Generator | All agent outputs | Dark-theme PDF reports, 4-sheet Excel exports, auto-archived |

### Response Formatter

The Response Formatter (`backend/app/utils/response_formatter.py`) transforms raw agent outputs into structured chat-friendly content:

| Format | Structure | Frontend Component |
|--------|-----------|-------------------|
| **Markdown** | Headers, bullets, bold/italic | `RichContent.jsx` (react-markdown) |
| **Table** | `{columns: [...], rows: [...]}` | `TableRenderer.jsx` |
| **Chart** | `{type, labels, datasets}` | `ChartRenderer.jsx` (Recharts) |
| **PDF Link** | `{url, title, description}` | `PdfDownloadCard.jsx` |
| **Suggestions** | `["Follow-up question 1", ...]` | `SuggestedQueries.jsx` |

### Decision Rules Engine

The Decision Rules Engine (`backend/app/decision/rules_engine.py`) applies explicit pharma strategy rules on top of agent data:

| Rule | Trigger Condition | Output Flag |
|------|-------------------|-------------|
| **Whitespace Detection** | High disease burden + low trial activity | "Underexplored indication" |
| **Biosimilar Opportunity** | Patent expiry within 2 years | "Biosimilar entry window" |
| **Formulation Gap** | Oral drug with injection-only competitors | "Reformulation opportunity" |
| **Geographic Arbitrage** | High import volume + no local manufacturing | "Local production opportunity" |
| **Unmet Need Alert** | Unmet need score > 75 + <3 competitors | "High unmet need, low competition" |

### Chat-First UI Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Chat-First Frontend Layout                     │
│                                                                  │
│  ┌──────────────┐  ┌──────────────────────────────────────────┐  │
│  │   Sidebar    │  │              Chat Window                 │  │
│  │              │  │  ┌────────────────────────────────────┐  │  │
│  │ • Chat (/)   │  │  │  Message Thread (scrollable)       │  │  │
│  │ • Dashboard  │  │  │                                    │  │  │
│  │ • Search     │  │  │  [User] "What are unmet needs..."  │  │  │
│  │ • Results    │  │  │                                    │  │  │
│  │ • History    │  │  │  [AI] Agent Activity Indicators     │  │  │
│  │ • Saved      │  │  │       ┌─────────────────────┐      │  │  │
│  │ • Settings   │  │  │       │ Table: Indications  │      │  │  │
│  │              │  │  │       └─────────────────────┘      │  │  │
│  │              │  │  │       ┌─────────────────────┐      │  │  │
│  │              │  │  │       │ Chart: Bar Scores   │      │  │  │
│  │              │  │  │       └─────────────────────┘      │  │  │
│  │              │  │  │       [Download PDF Report]         │  │  │
│  │              │  │  │       [Suggested Questions]         │  │  │
│  │              │  │  └────────────────────────────────────┘  │  │
│  │              │  │  ┌────────────────────────────────────┐  │  │
│  │              │  │  │ Chat Input + Send + File Upload    │  │  │
│  │              │  │  └────────────────────────────────────┘  │  │
│  └──────────────┘  └──────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### Chat Components

| Component | File | Purpose |
|-----------|------|---------|
| `ChatWindow` | `components/chat/ChatWindow.jsx` | Scrollable message thread |
| `MessageBubble` | `components/chat/MessageBubble.jsx` | User/AI message with timestamp |
| `RichContent` | `components/chat/RichContent.jsx` | Renders markdown, tables, charts, PDF links |
| `ChatInput` | `components/chat/ChatInput.jsx` | Text input + send + file upload button |
| `AgentActivity` | `components/chat/AgentActivity.jsx` | Animated agent working indicators |
| `SuggestedQueries` | `components/chat/SuggestedQueries.jsx` | Clickable follow-up questions |
| `FileUploadZone` | `components/chat/FileUploadZone.jsx` | Drag-and-drop PDF upload |
| `TableRenderer` | `components/chat/TableRenderer.jsx` | Data tables with color-coded values |
| `ChartRenderer` | `components/chat/ChartRenderer.jsx` | Inline Recharts bar/radar charts |
| `PdfDownloadCard` | `components/chat/PdfDownloadCard.jsx` | Styled PDF download button |

---

## 4. Technology Stack

### Backend Technologies

```
┌─────────────────────────────────────────────────────────┐
│                    Backend Stack                         │
├─────────────────────────────────────────────────────────┤
│  Language        │  Python 3.12                         │
│  Web Framework   │  FastAPI 0.109                       │
│  Orchestration   │  LangGraph 1.0 (LangChain)           │
│  HTTP Client     │  httpx, aiohttp, requests             │
│  Data Validation │  Pydantic v2.7+                      │
│  WebSocket       │  FastAPI WebSocket                   │
│  PDF Generation  │  Jinja2 + Playwright (Chromium)       │
│  Excel Export    │  OpenPyXL 3.1+                       │
│  Caching         │  JSON file-based (7-day TTL)          │
│  Vector DB       │  ChromaDB                            │
│  LLM Providers   │  Google Gemini, Ollama               │
└─────────────────────────────────────────────────────────┘
```

### Frontend Technologies

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend Stack                        │
├─────────────────────────────────────────────────────────┤
│  Framework       │  React 19.2                          │
│  Build Tool      │  Vite 7.2                            │
│  State Mgmt      │  Zustand 5.0                         │
│  HTTP Client     │  Axios 1.13                          │
│  Styling         │  Tailwind CSS 3.4                    │
│  Animations      │  Framer Motion 12.31                 │
│  Icons           │  Lucide React                        │
│  Charts          │  Recharts 3.6                        │
│  Graph Viz       │  React Force Graph 2D 1.29           │
│  Real-time       │  Native WebSocket                    │
└─────────────────────────────────────────────────────────┘
```

### External APIs

| API                | Purpose               | Rate Limit | Auth Required |
| ------------------ | --------------------- | ---------- | ------------- |
| PubMed E-utilities | Scientific literature | 3 req/s    | No            |
| ClinicalTrials.gov | Clinical trial data   | 1 req/s    | No            |
| ChEMBL             | Bioactivity data      | 2 req/s    | No            |
| USPTO PatentsView  | Patent landscape      | 5 req/s    | No (free)     |
| FDA Orange Book    | Patent/exclusivity    | N/A        | No            |
| OpenFDA            | Adverse events        | 4 req/s    | No            |
| OpenTargets        | Target-disease assoc. | 10 req/s   | No            |
| WHO GHO            | Disease burden        | None       | No            |
| Wikidata SPARQL    | Epidemiology          | None       | No            |
| Europe PMC         | Literature stats      | None       | No            |
| Google Gemini      | AI synthesis + intent | Per quota  | Yes           |

---

## 5. Multi-Agent System

### Overview

The platform deploys **18 specialized agents** organized into **5 tiers** plus a **chat orchestration layer**. All pipeline agents extend the `BaseAgent` abstract class, ensuring a uniform interface for the LangGraph workflow. The 3 EY Pipeline Wrappers (Tier 5) adapt chat worker agents to this same interface, creating a **unified brain** where both Search and Chat share the same 18-agent pipeline.

### Agent Architecture

All pipeline agents inherit from `BaseAgent` abstract class:

```
┌─────────────────────────────────────────────────────────────────┐
│                      BaseAgent (Abstract)                        │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Properties:                                               │  │
│  │  - name: str           (display name)                      │  │
│  │  - description: str    (agent purpose)                     │  │
│  │  - data_sources: List[str]  (external APIs used)           │  │
│  │                                                            │  │
│  │  Abstract Methods:                                         │  │
│  │  - fetch_data(drug_name, context) → dict (raw API data)    │  │
│  │  - process_data(raw_data, drug_name) → List[EvidenceItem]  │  │
│  │                                                            │  │
│  │  Concrete Methods:                                         │  │
│  │  - run(drug_name) → AgentResponse (orchestrates flow)      │  │
│  │  - test_connection() → bool (health check)                 │  │
│  │  - _extract_indication(text) → str (keyword matching)      │  │
│  │  - _sanitize_drug_name(name) → str                         │  │
│  │  - _truncate_text(text, max_len) → str                     │  │
│  │                                                            │  │
│  │  Run Flow:                                                 │  │
│  │    run() → fetch_data() → process_data() → AgentResponse   │  │
│  │    (with timing, error handling, logging)                   │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

**EvidenceItem Schema** — the standardized output of every agent:

| Field | Type | Description |
|-------|------|-------------|
| `source` | str | Agent name (e.g., "PubMed", "ChEMBL") |
| `indication` | str | Medical condition (e.g., "Type 2 Diabetes") |
| `summary` | str | Brief description of the evidence |
| `relevance_score` | float | 0.0 – 1.0 relevance to drug repurposing |
| `url` | str | Link to source |
| `publication_date` | str | ISO date string |
| `evidence_type` | str | Category (e.g., "clinical_trial", "literature", "bioactivity") |

### Agent Summary Table

| Tier | # | Agent | Data Source | API Endpoint | Max Results | Key Features |
|------|---|-------|-------------|--------------|-------------|--------------|
| 1 | 1 | Literature | PubMed/NCBI | Entrez E-utilities | 50 articles | MeSH terms, recency scoring, repurposing keyword boost |
| 1 | 2 | Clinical Trials | ClinicalTrials.gov | REST API v2 | 100 trials | Phase scoring, 3-fallback bot detection, status tracking |
| 1 | 3 | Bioactivity | ChEMBL (EBI) | ChEMBL REST API | 100 activities | IC50 potency scoring, target enrichment, disease inference |
| 1 | 4 | Patent | USPTO PatentsView | PatentsView v2 | 25 patents | FTO risk assessment, expiry estimation, curated fallback |
| 1 | 5 | Internal | Mock R&D DB | Local (in-memory) | Variable | 50+ curated drugs, priority ranking, confidential flag |
| 2 | 6 | OpenFDA | FDA | 3 FDA endpoints | 20 | FAERS adverse events + drug labels + recalls |
| 2 | 7 | OpenTargets | Open Targets | GraphQL API | Variable | Phase-based scoring, mechanisms of action, disease links |
| 2 | 8 | Semantic Scholar | Semantic Scholar | Paper Search API | 50 papers | Citation influence metrics, 429 retry backoff, PDF detection |
| 3 | 9 | DailyMed | NLM DailyMed | SPL search API | 10 labels | FDA label structure, active ingredients, SPL documents |
| 3 | 10 | KEGG | KEGG | KEGG REST API | 150 | Pathway-disease linking, plain-text parser, multi-drug |
| 3 | 11 | UniProt | UniProt | REST search API | 20 proteins | Disease associations, protein function, dual-fallback search |
| 3 | 12 | Orange Book | FDA Orange Book | drugsfda API | 20 approvals | Submission-level parsing, TE codes, exclusivity data |
| 4 | 13 | RxNorm | NLM RxNorm | 6 REST endpoints | 5/category | 5-category parallel queries, interaction severity, drug classes |
| 4 | 14 | WHO | WHO EML (curated) | Local (in-memory) | 20+ entries | Essential medicines status, 7 disease burden profiles |
| 4 | 15 | DrugBank | DrugBank API | /drugs endpoint | 10+ items | 11-drug curated fallback, targets, toxicity, pharmacology |
| 4 | 16 | Market Data | WHO GHO/Wikidata/PMC | 3 public APIs | N/A | 3-source convergence, ICD-10 mapping, market size estimation |
| 5 | 17 | **IQVIA Pipeline** | MarketAnalyzer | Internal delegation | 14 indications | Scans 14 therapeutic areas for market size, CAGR, unmet need |
| 5 | 18 | **EXIM Pipeline** | EXIMAgent | Internal delegation | Per drug | Import-export trade volumes as evidence items |
| 5 | 19 | **Web Intel Pipeline** | WebIntelligenceAgent | Internal delegation | 6 results | Guidelines, RWE, news, publications as evidence |
| Chat | — | **Master Agent** | 7 Worker Groups + Pipeline | LLM + all agents | — | Intent classification, entity extraction, response synthesis |
| Chat | — | **EXIM Trade Agent** | UN Comtrade (mock) | Local database | 8 drugs | Exporter/importer tables, YoY growth, strategic insights |
| Chat | — | **Web Intelligence Agent** | Curated web results | Topic matching | 6 results | Source type classification, credibility weighting |
| Chat | — | **File Upload Agent** | ChromaDB vector store | Local RAG | Variable | PDF chunking, semantic search, context-aware Q&A |

---

### TIER 1 — Core Evidence Agents

Core agents query the primary biomedical databases that form the foundation of every drug repurposing analysis. These agents provide the highest-impact evidence: publications, clinical trials, molecular bioactivity, patent landscape, and proprietary internal data.

#### 1. Literature Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/literature_agent.py` |
| **Data Source** | PubMed / NCBI Entrez E-utilities |
| **API** | `Entrez.esearch()` + `Entrez.efetch()` (via BioPython) |
| **Max Results** | 50 articles (configurable) |
| **Rate Limit** | `PUBMED_RATE_LIMIT` from config |
| **Evidence Type** | `literature` |

**Purpose:** Searches the world's largest biomedical literature database (35M+ articles) for drug repurposing evidence, off-label use studies, and repositioning publications.

**How It Works:**
- Constructs a targeted PubMed query: `"{drug_name} AND (repurposing OR repositioning OR new indication OR off-label)"`
- Uses BioPython's Entrez module (synchronous, executed in a thread pool via `asyncio`)
- Fetches article metadata: PMID, title, abstract, year, authors, journal

**Relevance Scoring:**
- Base score: 0.5
- Recency boost: +0.2 (≤3 years), +0.15 (≤5 years), +0.1 (≤10 years)
- Keyword boost: additional score for repurposing-specific terms in title/abstract

**Key Features:**
- Indication extraction from title and abstract text using keyword matching
- Custom connection test via `Entrez.einfo()`
- Thread-pooled execution for the synchronous Entrez API

---

#### 2. Clinical Trials Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/clinical_trials_agent.py` |
| **Data Source** | ClinicalTrials.gov REST API v2 |
| **API** | `https://clinicaltrials.gov/api/v2/studies` |
| **Max Results** | 100 trials (configurable) |
| **Rate Limit** | `CLINICAL_TRIALS_RATE_LIMIT` |
| **Evidence Type** | `clinical_trial` |

**Purpose:** Searches the world's largest clinical trial registry (450K+ trials) for active, completed, and planned studies involving the target drug.

**How It Works:**
- Queries the v2 REST API with drug name search
- Implements a **3-fallback architecture** to handle bot detection and TLS fingerprinting:
  1. `aiohttp` with browser-like headers and custom SSL context
  2. `curl` subprocess (bypasses TLS fingerprinting entirely)
  3. `httpx` as a last resort
- Handles both API v1 (direct array) and v2 (wrapped) response formats

**Relevance Scoring:**
- Phase-weighted: Phase 4 > Phase 3 > Phase 2 > Phase 1
- Status boost: completed trials score higher than recruiting/planned
- Recency: recently completed trials get additional score

**Key Features:**
- Triple-fallback for maximum reliability against API blocking
- Browser-like headers to avoid 403 responses
- Cross-platform curl fallback (Windows/Unix)
- Extracts: NCT ID, phase, status, conditions, enrollment, start/completion dates

---

#### 3. Bioactivity Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/bioactivity_agent.py` |
| **Data Source** | ChEMBL (EMBL-EBI) |
| **API** | `https://www.ebi.ac.uk/chembl/api/data` |
| **Max Results** | 100 activities (configurable) |
| **Rate Limit** | `CHEMBL_RATE_LIMIT` |
| **Evidence Type** | `bioactivity` |

**Purpose:** Fetches molecular activity data from the world's largest bioactivity database (2M+ compounds). Provides IC50/EC50/Ki/Kd values, target mapping, and potency assessments critical for mechanistic repurposing evidence.

**How It Works:**
- Step 1: Search molecule by drug name → get ChEMBL ID
- Step 2: Query bioactivity data (IC50, EC50, Ki, Kd values)
- Step 3: Enrich with target protein information (parallel requests for up to 20 unique targets)
- Groups activities by target and calculates average IC50 values

**Relevance Scoring:**
- IC50 potency: < 100 nM (+0.3), < 1 μM (+0.2), < 10 μM (+0.1)
- Activity count boost for targets with multiple data points
- Base score: 0.5

**Key Features:**
- Target enrichment with parallel API requests
- IC50-based potency assessment (sub-nanomolar = highly druggable)
- Target-to-disease keyword mapping (kinase → cancer, PPAR → diabetes, COX → inflammation, etc.)
- Connection test via `/status.json` endpoint

---

#### 4. Patent Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/patent_agent.py` |
| **Data Source** | USPTO PatentsView API (free, no key required) |
| **API** | `https://search.patentsview.org/api/v1/patent/` |
| **Max Results** | 25 patents (configurable) |
| **Rate Limit** | `USPTO_RATE_LIMIT` |
| **Evidence Type** | `patent` |

**Purpose:** Searches the US patent database (12M+ patents) for IP landscape analysis including patent expiry timelines, freedom-to-operate (FTO) risk assessment, and competitive filing activity.

**How It Works:**
- Queries PatentsView v2 API with title/abstract text search
- Falls back to curated mock data for 5 common drugs if API unreachable
- Calculates patent expiry (20 years from filing date)
- Assigns FTO risk levels based on remaining patent life

**Relevance Scoring:**
- Base: 0.4
- Recency boost: recent patents (+0.15)
- Keyword boost: repurposing/repositioning terms (+0.1)
- Drug name in title (+0.05)
- Expiring within 5 years (+0.1)

**FTO Risk Assessment:**

| Remaining Life | FTO Risk | Meaning |
|----------------|----------|---------|
| > 10 years | **High** | Strong patent protection, limited FTO |
| 5-10 years | **Medium** | Moderate protection, plan around expiry |
| < 5 years | **Low** | Approaching expiry, FTO improving |
| Expired | **Clear** | No patent barrier |

**Key Features:**
- Curated mock data fallback for metformin, sildenafil, adalimumab, ibuprofen, atorvastatin
- `get_patent_landscape()` helper returns formatted tables + competitive filer charts for chat
- Patent expiry estimation (note: does not account for PTE/PTA extensions)

---

#### 5. Internal Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/internal_agent.py` |
| **Data Source** | In-memory mock R&D database |
| **API** | Local (no external calls) |
| **Max Results** | Variable (typically 3-5 per drug) |
| **Rate Limit** | None |
| **Evidence Type** | `internal` |

**Purpose:** Simulates a proprietary pharmaceutical R&D database with 50+ curated drugs and their repurposing potential. Demonstrates enterprise RAG capability — in production, this would connect to a company's internal knowledge base.

**How It Works:**
- Looks up drug name (case-insensitive) in an in-memory dictionary of 50+ drugs
- Each entry contains: indications (1-3 repurposing targets), research notes, priority level
- Simulates realistic database latency (0.5s `asyncio.sleep`)
- Returns generic "Under Investigation" placeholder for unknown drugs

**Relevance Scoring:**
- Priority-based: High = 0.8, Medium = 0.6, Low = 0.4

**Drug Coverage (examples):**

| Drug | Priority | Repurposing Indications |
|------|----------|------------------------|
| Metformin | High | Longevity, Cancer Prevention, Neuroprotection |
| Sildenafil | High | PAH (approved), Raynaud's, Alzheimer's |
| Propranolol | High | Infantile hemangioma, Cancer metastasis, PTSD |
| Disulfiram | High | Cancer (glioblastoma), Lyme disease, Cocaine addiction |
| Thalidomide | High | Multiple myeloma, ENL, Crohn's disease |
| Rapamycin | High | Anti-aging, Organ transplant, Tuberous sclerosis |
| Aspirin | Medium | Colorectal cancer prevention, Pre-eclampsia |
| Statins | Medium | Alzheimer's, Cancer, Anti-inflammatory |

**Key Features:**
- All evidence marked `confidential=True` in metadata
- 50+ drugs spanning oncology, neurology, cardiology, immunology, infectious disease
- Research notes include mechanism rationale and trial phase context

---

### TIER 2 — Regulatory & Target Validation Agents

Tier 2 agents provide regulatory safety data, target validation, and enhanced literature evidence. They corroborate Tier 1 findings with adverse event profiles, gene-disease associations, and citation-weighted publications.

#### 6. OpenFDA Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/openfda_agent.py` |
| **Data Source** | FDA (3 endpoints) |
| **API** | `https://api.fda.gov/drug/` (event, label, enforcement) |
| **Max Results** | 20 (configurable) |
| **Rate Limit** | 240 req/min (no API key required) |
| **Evidence Type** | `adverse_event`, `drug_label`, `recall` |

**Purpose:** Queries three separate FDA data streams — FAERS adverse event reports, drug labeling information, and enforcement/recall actions — to build a safety profile for the drug.

**How It Works:**
- Parallel queries to 3 FDA endpoints:
  1. **FAERS Adverse Events** — counts adverse reactions by term
  2. **Drug Labels** — brand/generic name, manufacturer, indications
  3. **Enforcement Actions** — recalls with classification and reason
- Tags each result with `_data_type` for routing to specific processors

**Relevance Scoring:**
- Adverse events: count-based (>10K reports = 0.85, >5K = 0.75, >1K = 0.65, >100 = 0.55)
- Recalls: classification-based (Class I = 0.9, Class II = 0.7, Class III = 0.5)
- Labels: fixed 0.6

**Key Features:**
- Reaction-to-indication mapping (cardiac reactions → Cardiovascular Disease, neoplasm → Cancer, etc.)
- Three distinct evidence streams from a single agent
- No API key required (240 requests/minute rate limit)

---

#### 7. OpenTargets Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/opentargets_agent.py` |
| **Data Source** | Open Targets Platform |
| **API** | `https://api.platform.opentargets.org/api/v4/graphql` |
| **Max Results** | Variable (all associations returned) |
| **Rate Limit** | `OPENTARGETS_RATE_LIMIT` |
| **Evidence Type** | `target_validation` |

**Purpose:** Provides gene-disease association scores, known indications, and mechanisms of action from the Open Targets genomics platform. Critical for validating whether a drug's molecular targets are linked to potential repurposing indications.

**How It Works:**
- GraphQL query: searches for drug by name → returns drug ID
- Fetches: known indications (with clinical phase), mechanisms of action (target + action type), linked disease associations (with evidence scores)
- Skips weak associations (score < 0.1)

**Relevance Scoring (phase-based):**

| Clinical Phase | Relevance Score |
|----------------|-----------------|
| Phase 4 (approved) | 0.95 |
| Phase 3 | 0.85 |
| Phase 2 | 0.75 |
| Phase 1 | 0.65 |
| Preclinical | 0.50 |

**Key Features:**
- GraphQL-based queries (no REST)
- Multi-evidence type extraction: indications, mechanisms of action, linked diseases
- Therapeutic area extraction for each indication
- No API key required

---

#### 8. Semantic Scholar Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/semantic_scholar_agent.py` |
| **Data Source** | Semantic Scholar (Allen AI) |
| **API** | `https://api.semanticscholar.org/graph/v1/paper/search` |
| **Max Results** | 50 papers (configurable, capped at 100) |
| **Rate Limit** | Strict 429 handling with exponential backoff (10s → 20s → 40s) |
| **Evidence Type** | `literature` |

**Purpose:** Provides citation-weighted literature search with influence scoring. Complements the Literature Agent (PubMed) by adding citation metrics, influential citation counts, and open access PDF detection.

**How It Works:**
- Runs 1-3 consolidated search queries depending on API key availability:
  - Base: `"{drug_name} drug repurposing repositioning"`
  - With key: additional queries for `"repositioning therapeutic"` and `"new indication"`
- Rate-limited delays between queries (3-5s without key)
- Deduplicates by paperId across queries

**Relevance Scoring (multi-factor):**
- Citation boost: >500 citations (+0.25), >200 (+0.2), >100 (+0.15), >50 (+0.1), >10 (+0.05)
- Influential citation boost: >50 (+0.15), >20 (+0.1), >5 (+0.05)
- Recency boost: 2023+ (+0.15), 2020+ (+0.12), 2018+ (+0.08), 2015+ (+0.05)
- Keyword boost: +0.02 per repurposing keyword match (capped at +0.1)

**Key Features:**
- Advanced rate limit handling with exponential retry backoff
- Citation influence metrics (total + influential citations)
- Open access PDF URL detection
- Multi-keyword expansion when API key available
- Results sorted by composite relevance score

---

### TIER 3 — Drug Information & Pathway Agents

Tier 3 agents provide detailed drug labeling, biochemical pathway data, protein target information, and FDA approval/exclusivity records. They enrich the evidence base with mechanistic and regulatory context.

#### 9. DailyMed Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/dailymed_agent.py` |
| **Data Source** | DailyMed (NLM) |
| **API** | `https://dailymed.nlm.nih.gov/dailymed/services/v2/spls.json` |
| **Max Results** | 10 labels (configurable) |
| **Rate Limit** | `DAILYMED_RATE_LIMIT` |
| **Evidence Type** | `drug_label` |

**Purpose:** Fetches FDA-approved Structured Product Labeling (SPL) documents from DailyMed. Provides official drug labeling information including approved indications, active ingredients, and manufacturer data.

**How It Works:**
- Searches DailyMed SPL database by drug name
- Extracts: setid, brand name, generic name, labeler (manufacturer), active ingredients
- Links to DailyMed drugInfo.cfm pages for full label access
- Indication extracted from SPL title

**Relevance Scoring:** Fixed at 0.65 (regulatory-grade data)

**Key Features:**
- DailyMed setid as unique identifier
- Product-level active ingredient extraction
- Direct links to full FDA-approved labels

---

#### 10. KEGG Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/kegg_agent.py` |
| **Data Source** | KEGG (Kyoto Encyclopedia of Genes and Genomes) |
| **API** | `https://rest.kegg.jp/` (plain-text REST API) |
| **Max Results** | Up to 150 (3 drugs × 10 pathways × 15 diseases) |
| **Rate Limit** | `KEGG_RATE_LIMIT` |
| **Evidence Type** | `pathway` |

**Purpose:** Maps drugs to biological pathways and disease associations. Essential for understanding the mechanistic basis of repurposing — if a drug modulates a pathway linked to a new disease, that's a strong repurposing signal.

**How It Works:**
- Step 1: Search drug → `/find/drug/{drug_name}` (tab-delimited response)
- Step 2: Get drug details → `/get/{drug_id}` (flat-file format)
- Step 3: Link to pathways → `/link/pathway/{drug_id}`
- Step 4: Link to diseases → `/link/disease/{drug_id}`
- Step 5: Fetch pathway/disease names for human-readable output
- Processes up to 3 matching drug IDs

**Relevance Scoring:**
- Disease links: 0.6 (direct disease association)
- Pathway info: 0.55 (indirect mechanism evidence)

**Key Features:**
- Custom plain-text/flat-file parser (KEGG does not return JSON)
- Multi-step data linking (drug → pathway → disease)
- Disease name normalization via `_normalize_disease_name()`
- Async handling of synchronous text API

---

#### 11. UniProt Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/uniprot_agent.py` |
| **Data Source** | UniProt (Universal Protein Resource) |
| **API** | `https://rest.uniprot.org/uniprotkb/search` |
| **Max Results** | 20 proteins (configurable) |
| **Rate Limit** | `UNIPROT_RATE_LIMIT` |
| **Evidence Type** | `protein_target` |

**Purpose:** Fetches protein target data and disease associations from the world's most comprehensive protein database. Links drug targets to diseases via protein function annotations.

**How It Works:**
- Searches UniProt by drug name with field selection (accession, protein name, gene names, organism, disease comments, function, pathway)
- Dual-fallback search: quoted query first, unquoted if that fails
- Processes two comment types:
  1. **DISEASE** comments → extracts disease associations (relevance: 0.65)
  2. **FUNCTION** comments → extracts protein function (relevance: 0.55)

**Key Features:**
- Handles UniProt API field deprecation gracefully
- Nested structure parsing for disease/function annotations
- Each disease comment creates a separate EvidenceItem for downstream scoring

---

#### 12. Orange Book Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/orange_book_agent.py` |
| **Data Source** | FDA Orange Book (via OpenFDA drugsfda API) |
| **API** | `https://api.fda.gov/drug/drugsfda.json` |
| **Max Results** | 20 applications (configurable) |
| **Rate Limit** | `ORANGE_BOOK_RATE_LIMIT` |
| **Evidence Type** | `regulatory` |

**Purpose:** Retrieves FDA drug application records, patent listings, and exclusivity data from the Orange Book. Critical for understanding the regulatory landscape — which indications are already approved, which patents protect them, and when exclusivity expires.

**How It Works:**
- Queries OpenFDA drugsfda endpoint by brand/generic name
- Parses at the submission level (ORIG, SUPPL) within each application
- Extracts: submission type, approval status, date, active ingredients, TE codes
- Enriches with exclusivity data

**Relevance Scoring:**
- Base: 0.5
- Approval boost: +0.25 (APPROVED), +0.15 (TENTATIVE)
- Original application boost: +0.15 (ORIG vs SUPPL)
- Recency: +0.1 (≤2 years), +0.05 (≤5 years)

**Key Features:**
- Submission-level granularity (not just application-level)
- Therapeutic Equivalence (TE) code extraction
- Application document type filtering
- Exclusivity period identification

---

### TIER 4 — Nomenclature, Global Health & Market Agents

Tier 4 agents provide drug normalization, WHO essential medicines status, comprehensive pharmacological data, and free epidemiology-based market intelligence. They round out the evidence base with global health context and commercial viability data.

#### 13. RxNorm Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/rxnorm_agent.py` |
| **Data Source** | NLM RxNorm |
| **API** | 6 REST endpoints under `https://rxnav.nlm.nih.gov/REST/` |
| **Max Results** | 5 per category (properties, related, interactions, classes) |
| **Rate Limit** | `RXNORM_RATE_LIMIT` |
| **Evidence Type** | `drug_info` |

**Purpose:** Provides drug normalization (standard naming via RxCUI), formulation variants, drug-drug interactions with severity, and therapeutic classification. Essential for understanding a drug's identity across different naming systems and its interaction profile.

**How It Works:**
- Step 1: Resolve drug name → RxCUI (Concept Unique Identifier), with approximate matching fallback
- Step 2: Query 4 categories in parallel:
  1. **Properties** — standard name, TTY, synonyms (relevance: 0.8)
  2. **Related drugs** — formulations, brand variants (relevance: 0.6, limit 5)
  3. **Interactions** — drug-drug interactions with severity (relevance: 0.7, limit 5)
  4. **Drug classes** — therapeutic classification (relevance: 0.7, limit 5)

**Key Features:**
- 5-category parallel queries for speed
- Interaction severity handling (critical, serious, moderate)
- Drug class → indication mapping
- Fallback to approximate term matching if exact lookup fails

---

#### 14. WHO Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/who_agent.py` |
| **Data Source** | WHO Essential Medicines List (curated) + disease burden estimates |
| **API** | Local (no external API calls) |
| **Max Results** | 20+ entries |
| **Rate Limit** | `WHO_RATE_LIMIT` |
| **Evidence Type** | `global_health` |

**Purpose:** Checks whether a drug is on the WHO Essential Medicines List (EML) and provides global disease burden data. EML status signals global health significance and can influence regulatory strategy (especially for LMIC markets).

**How It Works:**
- Checks 3 curated local dictionaries:
  1. **Essential Medicines** — 15 drugs with EML section, category, formulations, core/complementary status
  2. **Disease Burden** — 7 disease categories with prevalence, mortality, DALYs, trends
  3. **Similar Medicines** — category-based matches for related EML drugs
- Direct and partial name matching

**Relevance Scoring:**
- Essential medicine: 0.9 (highest — WHO-endorsed)
- Disease burden: 0.75 (global significance)
- Similar medicines: 0.5 (related context)

**Disease Burden Profiles:**

| Category | Prevalence | Deaths/Year | DALYs | Trend |
|----------|-----------|-------------|-------|-------|
| Diabetes | 537M | 6.7M | 67.9M | Increasing |
| Cardiovascular | 523M | 17.9M | 393M | Stable |
| Cancer | 19.3M new/yr | 10M | 250M | Increasing |
| Respiratory | 545M | 4M | 98.3M | Stable |
| Mental Health | 970M | 0.15M | 125.3M | Increasing |
| Infectious | 1.7B | 13.7M | 486M | Decreasing |
| Neurological | 276M | 6.8M | 92.5M | Increasing |

---

#### 15. DrugBank Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/drugbank_agent.py` |
| **Data Source** | DrugBank API (optional key) + curated fallback |
| **API** | `https://api.drugbank.com/v1/drugs` |
| **Max Results** | 10+ evidence items per drug |
| **Rate Limit** | `DRUGBANK_RATE_LIMIT` |
| **Evidence Type** | `drug_info` |

**Purpose:** Provides comprehensive pharmacological data — drug type, mechanism of action, targets, known indications, half-life, bioavailability, toxicity profile, and drug categories. The richest single-agent pharmacology source.

**How It Works:**
- If DrugBank API key available: queries `/drugs` endpoint
- Falls back to curated data for 11 common drugs (metformin, aspirin, atorvastatin, omeprazole, lisinopril, gabapentin, sildenafil, doxycycline, ibuprofen, naproxen, acetaminophen)
- Generates 5 evidence types per drug:
  1. Drug info overview (relevance: 0.85)
  2. Drug targets with mechanisms (relevance: 0.8, limit 5)
  3. Known indications (relevance: 0.9 — highest, each separate)
  4. Drug categories (relevance: 0.7)
  5. Toxicity/safety profile (relevance: 0.75)

**Key Features:**
- Optional API key with graceful fallback to curated data
- 11-drug curated database with full pharmacological profiles (DrugBank ID, CAS, groups, categories, targets, indications, mechanism, half-life, bioavailability, toxicity)
- Target mechanism extraction for repurposing insight

---

#### 16. Market Data Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/market_data_agent.py` |
| **Data Source** | WHO GHO + Wikidata SPARQL + Europe PMC |
| **API** | 3 public endpoints (all free, no key required) |
| **Max Results** | N/A (aggregated market data per indication) |
| **Rate Limit** | None (public APIs) |
| **Evidence Type** | `market_data` |

**Purpose:** Aggregates free epidemiology data from 3 public sources to estimate market size, patient populations, and disease burden — without requiring expensive market research subscriptions like IQVIA or GlobalData.

**How It Works:**
- Maps 20+ indication names to ICD-10 codes and Wikidata entity IDs
- Queries 3 sources in parallel:
  1. **WHO Global Health Observatory** — global DALYs by ICD-10 code
  2. **Wikidata SPARQL** — prevalence rate, incidence rate, affected population
  3. **Europe PMC** — regex extracts "X million patients" patterns from abstracts
- Combines sources into unified market estimate

**Market Size Estimation:**
- Formula: `patient_population_millions × 0.003` (conservative heuristic → billions USD)
- Data quality scoring: 2+ sources = "high", 1 = "medium", 0 = "low"

**Output Fields:**
- `patient_population_millions`, `prevalence_rate`, `dalys_millions`
- `estimated_market_size_billions`, `data_quality`

**Key Features:**
- 3-source convergence for reliable epidemiology
- ICD-10 and Wikidata entity ID mapping (20+ indications)
- Regex pattern extraction for literature-derived statistics
- In-memory caching with batch support
- **Completely free** — no paid API subscriptions required

---

### TIER 5 — EY Pipeline Wrappers (Unified Brain)

Tier 5 agents are **adapter wrappers** that bridge the gap between chat worker agents and the LangGraph pipeline. They implement the `BaseAgent` interface by delegating to existing chat workers, enabling those capabilities to run alongside the 15 core agents in the unified 18-agent pipeline. This is the architectural key to the **"one brain" design** — both Search and Chat share the same agent execution.

```
┌─────────────────────────────────────────────────────────────────┐
│                 Unified Brain — Pipeline Wrappers                │
│                                                                  │
│   Chat Worker Agent          Pipeline Wrapper          Pipeline  │
│   ┌──────────────┐       ┌──────────────────┐     ┌──────────┐ │
│   │MarketAnalyzer│──────▶│IQVIAPipelineAgent│────▶│LangGraph │ │
│   └──────────────┘       └──────────────────┘     │ 18-Agent │ │
│   ┌──────────────┐       ┌──────────────────┐     │ Workflow │ │
│   │  EXIMAgent   │──────▶│EXIMPipelineAgent │────▶│          │ │
│   └──────────────┘       └──────────────────┘     │          │ │
│   ┌──────────────┐       ┌──────────────────┐     │          │ │
│   │WebIntelAgent │──────▶│WebIntelPipeline  │────▶│          │ │
│   └──────────────┘       └──────────────────┘     └──────────┘ │
│                                                                  │
│   Pattern: Adapter Design Pattern                                │
│   Input:  Chat worker output (tables, summaries)                 │
│   Output: List[EvidenceItem] (standardized for scoring)          │
└─────────────────────────────────────────────────────────────────┘
```

#### 17. IQVIA Pipeline Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/iqvia_pipeline_agent.py` |
| **Wraps** | `MarketAnalyzer` from `app.market.market_analyzer` |
| **Evidence Type** | `market_data` |
| **Relevance Score** | Fixed 0.6 |

**Purpose:** Scans 14 major therapeutic areas for market size, CAGR, unmet need, and patient population data. Converts market analysis into EvidenceItems so market intelligence feeds into the 4D scoring pipeline.

**14 Therapeutic Areas Scanned:**
Type 2 Diabetes, Cancer, Alzheimer's Disease, Cardiovascular Disease, Obesity, NASH, Chronic Pain, Depression, Rheumatoid Arthritis, Parkinson's Disease, Asthma, COPD, Multiple Sclerosis, Psoriasis

**How It Works:**
- Iterates all 14 indications regardless of drug input
- Calls `market_analyzer.analyze_market(indication, drug_name)` for each
- Filters: only includes indications with `estimated_market_size_usd > 0`
- Creates EvidenceItem per indication with formatted summary:
  `"Market: $XB, CAGR: Y%, Unmet Need Score: Z/100"`

---

#### 18. EXIM Pipeline Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/exim_pipeline_agent.py` |
| **Wraps** | `EXIMAgent` from `app.agents.exim_agent` |
| **Evidence Type** | `market_data` |
| **Relevance Score** | 0.5–0.6 |

**Purpose:** Converts import/export pharmaceutical trade data into EvidenceItems for pipeline scoring. Provides supply chain context: trade volumes, top exporters/importers, YoY growth, and strategic sourcing insights.

**How It Works:**
- Delegates to `exim.get_trade_data(drug_name)`
- Validates: returns empty if molecule = "Unknown"
- Creates 3+ EvidenceItems from single trade record:
  1. Overall trade profile (global volume, value, CAGR, trend)
  2. Individual insight items (up to 5+ strategic observations)
  3. Top exporter items (up to 3 countries)

---

#### 19. Web Intelligence Pipeline Agent

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/web_intelligence_pipeline_agent.py` |
| **Wraps** | `WebIntelligenceAgent` from `app.agents.web_intelligence_agent` |
| **Evidence Type** | `clinical_guideline`, `literature`, `real_world_evidence`, `regulatory_news` |
| **Relevance Score** | 0.7 (high credibility) / 0.5 (other) |

**Purpose:** Converts web search results — clinical guidelines, publications, real-world evidence (RWE), and regulatory news — into EvidenceItems for pipeline scoring.

**Source Type → Evidence Type Mapping:**

| Web Source Type | Evidence Type | Example |
|-----------------|---------------|---------|
| Guideline | `clinical_guideline` | NCCN Clinical Guidelines 2025 |
| Publication | `literature` | Lancet systematic review |
| RWE | `real_world_evidence` | Real-world study (n=45,000) |
| News | `regulatory_news` | FDA approval announcement |

---

### Chat Orchestration Layer

The chat layer sits above the pipeline and provides conversational AI capabilities. These agents are **not part of the 18-agent pipeline** — they are invoked by the Master Agent to handle specific chat intents.

#### Master Agent (Conversation Orchestrator)

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/master_agent.py` (~1,013 lines) |
| **Role** | Central orchestrator for all chat interactions |
| **LLM** | Gemini (with rule-based fallback) |

**Purpose:** The brain of the conversational interface. Interprets every user message, classifies intent, extracts entities, routes to the appropriate worker agents, caches pipeline results, and synthesizes rich responses with tables, charts, and follow-up suggestions.

**Intent Classification (10 intents):**

| Intent | Trigger | Routed To |
|--------|---------|-----------|
| `drug_analysis` | "Analyze metformin", "What can X treat?" | Full 18-agent pipeline |
| `report_generation` | "Generate report for X" | Pipeline → PDF → Archive |
| `market_query` | "Market size for diabetes drugs" | IQVIA Insights (MarketAnalyzer) |
| `patent_lookup` | "Patent landscape for X" | Patent Agent + Orange Book |
| `exim_data` | "Import data for metformin" | EXIM Trade Agent |
| `clinical_trials` | "Active trials for X" | Clinical Trials Agent |
| `web_search` | "Latest guidelines for X" | Web Intelligence Agent |
| `file_summary` | "Summarize uploaded document" | Internal Knowledge (ChromaDB RAG) |
| `comparison` | "Compare metformin vs semaglutide" | Multi-drug pipeline execution |
| `general_question` | "What is drug repurposing?" | Direct LLM response |

**8 Worker Agent Runners:**

| Runner | Method | Output |
|--------|--------|--------|
| Drug Pipeline | `_run_drug_pipeline()` | Top 10 opportunities table + bar chart + decision rules |
| Market Analysis | `_run_market_agent()` | Market overview table + dual-axis chart |
| EXIM Trade | `_run_exim_agent()` | Exporter/importer tables + bar chart |
| Patent Landscape | `_run_patent_agent()` | Patent tables + FTO analysis + expiry data |
| Clinical Trials | `_run_clinical_trials_agent()` | Trials table (phase, status, indication) |
| Web Intelligence | `_run_web_agent()` | Web results table + source links |
| Internal Knowledge | `_run_internal_agent()` | ChromaDB vector search results |
| Report Generator | `_run_report_agent()` | PDF + Excel generation → archive → download URL |

**Key Features:**
- **Pipeline Result Cache:** 30-minute TTL, max 20 entries — reuses pipeline results within conversations
- **LLM-First, Rules-Fallback:** Uses Gemini for intent classification, falls back to keyword-based rules if LLM unavailable
- **Smart Drug Extraction:** Scans full conversation history for drug name mentions
- **Decision Rules Integration:** Applies pharma heuristics (whitespace detection, biosimilar windows, geographic arbitrage)
- **Multi-Format Export:** Report generation produces both PDF and Excel, auto-archived

#### EXIM Trade Agent (Chat Worker)

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/exim_agent.py` |
| **Data Source** | Curated mock data (based on UN Comtrade / Indian DGFT patterns) |
| **Drug Coverage** | 8 drugs: metformin, atorvastatin, ibuprofen, sildenafil, adalimumab, semaglutide, aspirin + default |

**Purpose:** Provides pharmaceutical import/export trade analysis for chat responses. Returns formatted tables of top exporters/importers, trade volumes, YoY growth rates, and strategic sourcing insights.

**Output includes:** Exporter table, importer table, market share bar chart, markdown summary with key insights, 5-year CAGR, and trend narrative.

#### Web Intelligence Agent (Chat Worker)

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/web_intelligence_agent.py` |
| **Data Source** | 40+ pre-curated web results organized by topic |
| **Topics** | Oncology, Diabetes, Cardiovascular, Alzheimer's, Respiratory, Biosimilar, Patent |

**Purpose:** Provides web search results for chat responses — clinical guidelines, publications, real-world evidence, and regulatory news. Uses topic-based keyword matching to route queries to relevant curated results.

**Output includes:** Results table (title, source type, date, credibility), markdown summary with linked sources, top 6 results per query.

#### File Upload Agent (Chat Worker)

| Property | Value |
|----------|-------|
| **File** | `backend/app/agents/file_upload_agent.py` |
| **Data Source** | User-uploaded PDFs → ChromaDB vector store |

**Purpose:** Handles PDF uploads from the chat interface. Chunks documents, generates embeddings, indexes in ChromaDB, and enables semantic search for context-aware Q&A over uploaded files.

---

### Agent Execution Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    Parallel Agent Execution                      │
│                                                                  │
│   asyncio.gather() executes all 18 agents concurrently:         │
│                                                                  │
│   TIER 1 — Core Evidence                                        │
│   ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                      │
│   │Lit. │ │Clin.│ │Bio. │ │Pat. │ │Intl.│                      │
│   │PubMd│ │Trls │ │ChEMB│ │USPTO│ │R&D  │                      │
│   └──┬──┘ └──┬──┘ └──┬──┘ └──┬──┘ └──┬──┘                      │
│      │       │       │       │       │                          │
│   TIER 2 — Regulatory & Targets                                 │
│   ┌─────┐ ┌─────┐ ┌─────┐                                      │
│   │Open │ │Open │ │Sem. │                                      │
│   │FDA  │ │Trgt │ │Schol│                                      │
│   └──┬──┘ └──┬──┘ └──┬──┘                                      │
│      │       │       │                                          │
│   TIER 3 — Drug Info & Pathways                                 │
│   ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                              │
│   │Daily│ │KEGG │ │Uni  │ │Orng │                              │
│   │Med  │ │Path │ │Prot │ │Book │                              │
│   └──┬──┘ └──┬──┘ └──┬──┘ └──┬──┘                              │
│      │       │       │       │                                  │
│   TIER 4 — Nomenclature & Market                                │
│   ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                              │
│   │Rx   │ │WHO  │ │Drug │ │Mkt  │                              │
│   │Norm │ │EML  │ │Bank │ │Data │                              │
│   └──┬──┘ └──┬──┘ └──┬──┘ └──┬──┘                              │
│      │       │       │       │                                  │
│   TIER 5 — EY Pipeline Wrappers                                 │
│   ┌─────┐ ┌─────┐ ┌─────┐                                      │
│   │IQVIA│ │EXIM │ │Web  │  ← Adapts chat workers → BaseAgent   │
│   │Pipe │ │Pipe │ │Intel│                                      │
│   └──┬──┘ └──┬──┘ └──┬──┘                                      │
│      │       │       │                                          │
│      └───────┴───────┴──────────────────────────────┘           │
│                              │                                   │
│                              ▼                                   │
│                    ┌─────────────────┐                          │
│                    │ Aggregate All   │                          │
│                    │ Evidence Items  │                          │
│                    │ (150-500 items) │                          │
│                    └─────────────────┘                          │
│                                                                  │
│   Total execution time: 20-40 seconds (vs 120+ sequential)      │
│   All agents fail gracefully — partial results always returned   │
└─────────────────────────────────────────────────────────────────┘
```

### Agent → EY Worker Group Mapping

The frontend displays 18 agents organized into **7 EY Worker Agent Groups** (collapsible to show individual sources):

| EY Worker Group | Pipeline Agents | Chat Worker | Combined Output |
|-----------------|----------------|-------------|-----------------|
| **IQVIA Insights** | Market Data (#16), IQVIA Pipeline (#17) | MarketAnalyzer | Market size, CAGR, unmet need, patient populations |
| **EXIM Trade** | EXIM Pipeline (#18) | EXIMAgent | Trade volumes, exporters/importers, YoY growth, insights |
| **Patent Landscape** | Patent (#4), Orange Book (#12) | — | Patent filings, expiry, FTO risk, exclusivity, competitive filers |
| **Clinical Trials** | Clinical Trials (#2), OpenFDA (#6), DailyMed (#9), RxNorm (#13) | — | Active trials, phases, adverse events, drug labels, interactions |
| **Internal Knowledge** | Internal (#5) | File Upload Agent | Proprietary R&D data, uploaded PDF search, document Q&A |
| **Web Intelligence** | Literature (#1), Semantic Scholar (#8), Web Intel Pipeline (#19) | WebIntelligenceAgent | Publications, citations, guidelines, RWE, news |
| **Report Generator** | — | Report Agent | Dark-theme PDF, 4-sheet Excel, auto-archived |

---

## 6. 4D Composite Scoring System

### Overview

The platform uses a sophisticated 4-dimensional scoring system that evaluates drug repurposing opportunities across multiple strategic dimensions. Scoring happens in **two phases**: a **base scoring** phase using raw evidence and market data, followed by a **refinement phase** that adjusts scores using deeper comparative, scientific, and market segment analysis.

### Scoring Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    4D Composite Scoring                          │
│                                                                  │
│   PHASE 1: BASE SCORING (from raw evidence + market data)       │
│   ┌─────────────────┐  ┌─────────────────┐                      │
│   │   Scientific    │  │     Market      │                      │
│   │   Evidence      │  │  Opportunity    │                      │
│   │    (40%)        │  │    (25%)        │                      │
│   └────────┬────────┘  └────────┬────────┘                      │
│            │                    │                                │
│            ▼                    ▼                                │
│         ┌──────────────────────────────────────┐                │
│         │     Base Score = Σ(Wi × Si)          │                │
│         └──────────────────────────────────────┘                │
│            ▲                    ▲                                │
│            │                    │                                │
│   ┌────────┴────────┐  ┌────────┴────────┐                      │
│   │  Competitive    │  │  Development    │                      │
│   │   Landscape     │  │  Feasibility    │                      │
│   │    (20%)        │  │    (15%)        │                      │
│   └─────────────────┘  └─────────────────┘                      │
│                                                                  │
│   PHASE 2: ENHANCED REFINEMENT (+/- 20 pts per dimension)       │
│   ┌───────────────────────────────────────────────────────┐     │
│   │  Comparative Analysis    → Competitive & Feasibility  │     │
│   │  Market Segment Details  → Market Opportunity         │     │
│   │  Scientific Mechanism    → Scientific Evidence        │     │
│   │  Safety vs Std of Care   → Competitive & Feasibility  │     │
│   └───────────────────────────────────────────────────────┘     │
│                                                                  │
│   Final Score = Σ(Wi × (Base_Si + Refinement_Si))               │
│   Range: 0-100                                                  │
│                                                                  │
│   Confidence Levels:                                            │
│   • Very High: 85-100  • High: 70-84  • Moderate: 50-69        │
│   • Low: 30-49  • Very Low: 0-29                               │
└─────────────────────────────────────────────────────────────────┘
```

---

### 6.1 Scientific Evidence Score (Weight: 40%)

Evaluates the quality and quantity of scientific evidence supporting the drug-indication pair.

#### Base Formula

```
Base Scientific Score = Evidence Quantity + Source Diversity + Clinical Phase
                      + Evidence Quality + Mechanistic Support

Maximum Base Score: 100 points
```

#### Base Factor Breakdown

| Factor | Max Points | Calculation |
|--------|------------|-------------|
| **Evidence Quantity** | 25 | Based on number of evidence items |
| **Source Diversity** | 20 | 4 points per unique source (max 5 sources) |
| **Clinical Phase** | 25 | Based on highest clinical trial phase |
| **Evidence Quality** | 15 | Average relevance score × 15 |
| **Mechanistic Support** | 15 | Based on bioactivity/target data |

#### Evidence Quantity Scoring

| Evidence Count | Points | Classification |
|----------------|--------|----------------|
| ≥ 20 items | 25 | Strong evidence base |
| 10-19 items | 20 | Good evidence base |
| 5-9 items | 15 | Moderate evidence base |
| < 5 items | count × 3 | Limited evidence |

#### Clinical Phase Scoring

| Phase | Points | Description |
|-------|--------|-------------|
| Phase 4 / Post-Market | 25 | Highest confidence - real-world data |
| Phase 3 | 20 | Efficacy validation trials |
| Phase 2 | 15 | Dose-finding studies |
| Phase 1 | 10 | Early safety studies |
| No clinical data | 0 | Pre-clinical only |

#### Mechanistic Support Scoring

| Bioactivity/Target Evidence | Points |
|-----------------------------|--------|
| ≥ 5 mechanistic evidence items | 15 |
| 2-4 mechanistic evidence items | 10 |
| 1 mechanistic evidence item | 5 |
| None | 0 |

*Mechanistic sources: bioactivity (ChEMBL), opentargets, kegg, uniprot*

#### Enhanced Refinement: Scientific Evidence (cap: +/- 20 pts)

After base scoring, the scientific score is refined using detailed mechanism and publication data extracted from the scientific analysis:

| Refinement Factor | Condition | Points | Rationale |
|-------------------|-----------|--------|-----------|
| **Binding Affinity** | < 10 nM | +8 | Sub-10nM = highly potent, druggable target |
| | 10-100 nM | +5 | Good affinity |
| | 100-1000 nM | +2 | Moderate affinity |
| | > 10,000 nM | -3 | Weak binder, less likely effective |
| **Pathway Relevance** | ≥ 4 pathways | +5 | Polypharmacology support |
| | 2-3 pathways | +3 | Some pathway overlap |
| **Publication Quality** | Max citations ≥ 500 | +6 | Landmark paper validates hypothesis |
| | Max citations ≥ 100 | +3 | Well-cited evidence |
| **Mechanistic Rationale** | Contains pathway/mechanism keywords | +4 | Clear mechanistic link to indication |
| **Biomarker Availability** | ≥ 3 biomarkers | +4 | Strong biomarker panel for trial design |
| | 1-2 biomarkers | +2 | Some biomarker guidance |
| | 0 biomarkers | -2 | No biomarkers = harder trial design |

*Data source: `ScientificDetails` from the scientific extractor*

---

### 6.2 Market Opportunity Score (Weight: 25%)

Evaluates the commercial potential and market attractiveness of the indication.

#### Base Formula

```
Base Market Score = Market Size + Growth Rate + Unmet Need + Pricing Potential

Maximum Base Score: 100 points
```

#### Base Factor Breakdown

| Factor | Max Points | Calculation |
|--------|------------|-------------|
| **Market Size** | 30 | Based on market size in USD billions |
| **Growth Rate (CAGR)** | 20 | Based on compound annual growth rate |
| **Unmet Need** | 30 | (unmet_need_score / 100) × 30 |
| **Pricing Potential** | 20 | Based on pricing tier |

#### Market Size Scoring

| Market Size | Points | Classification |
|-------------|--------|----------------|
| ≥ $50 billion | 30 | Mega market |
| $10-49 billion | 25 | Large market |
| $1-9 billion | 20 | Medium market |
| < $1 billion | 10 | Small market |

#### Growth Rate (CAGR) Scoring

| CAGR | Points |
|------|--------|
| ≥ 10% | 20 |
| 7-9% | 15 |
| 5-6% | 10 |
| < 5% | 5 |

#### Pricing Potential Scoring

| Pricing Tier | Points | Description |
|--------------|--------|-------------|
| Premium | 20 | Specialty/orphan drug pricing |
| Standard | 15 | Brand pricing |
| Generic | 10 | Generic drug pricing |

#### Enhanced Refinement: Market Opportunity (cap: +/- 20 pts)

Base market scoring uses broad indication-level estimates. The refinement uses the **target market segment** analysis to adjust with more granular segment-level data:

| Refinement Factor | Condition | Points | Rationale |
|-------------------|-----------|--------|-----------|
| **Segment Unmet Need** | very_high | +8 | Segment-specific unmet need is more precise |
| | high | +4 | |
| | moderate | 0 | Already captured in base |
| | low | -5 | Segment is well-served despite broad indication need |
| **Segment Growth Rate** | ≥ 20% CAGR | +7 | Rapidly growing segment = timing advantage |
| | ≥ 12% CAGR | +4 | Above-average growth |
| | ≥ 8% CAGR | +2 | |
| | < 5% CAGR | -3 | Stagnant segment |
| **Segment Competition** | low | +7 | Blue ocean segment within broader indication |
| | medium | +2 | |
| | high | -4 | Crowded even at segment level |

*Data source: `MarketSegment` from the market segment analyzer*

#### Data Sources for Market Data

```
┌─────────────────────────────────────────────────────────────────┐
│                    Market Data Hierarchy                         │
│                                                                  │
│   1. Real-time APIs (if available)                              │
│      └─ WHO GHO, Wikidata SPARQL, Europe PMC                    │
│                                                                  │
│   2. Built-in Market Estimates (50+ indications)                │
│      └─ Based on GBD 2023, WHO Reports, Public Market Data      │
│                                                                  │
│   3. Smart Indication Matching                                   │
│      └─ Abbreviation mapping (60+ terms)                        │
│      └─ Fuzzy matching with Jaccard similarity                  │
│      └─ Category-based fallback                                 │
│                                                                  │
│   4. Default Estimates (for unknown indications)                │
│      └─ Market size: $5B, CAGR: 6%, Unmet need: 50             │
└─────────────────────────────────────────────────────────────────┘
```

---

### 6.3 Competitive Landscape Score (Weight: 20%)

Evaluates competition level (higher score = less competition = better opportunity).

#### Base Formula

```
Base Competitive Score = Starting Score (80) - Competitor Deductions

Starting Score: 80 points
Minimum Score: 10 points
```

#### Base Deduction Factors

| Factor | Max Deduction | Calculation |
|--------|---------------|-------------|
| **Competitor Count** | -40 | Based on total number of competitors |
| **Approved Competition** | -30 | Based on approved/late-stage drugs |
| **Big Pharma** | -20 | If major pharma companies are involved |

#### Competitor Count Deductions

| Competitors | Deduction | Interpretation |
|-------------|-----------|----------------|
| ≥ 10 competitors | -40 | Crowded space |
| 5-9 competitors | -25 | Competitive space |
| 2-4 competitors | -15 | Moderate competition |
| 0-1 competitors | 0 | Limited competition |

#### Approved Competition Deductions

| Competitive Status | Deduction |
|--------------------|-----------|
| Approved drugs exist | -30 |
| ≥ 3 Phase 3 trials | -25 |
| 1-2 Phase 3 trials | -15 |
| No late-stage competition | 0 |

#### Inferred Competition (when no competitor data)

If detailed competitor data is unavailable, competition is inferred from clinical trial evidence:

| Clinical Trial Evidence | Deduction |
|-------------------------|-----------|
| > 10 clinical trial items | -20 (suggests active interest) |
| ≤ 10 clinical trial items | 0 |

#### Enhanced Refinement: Competitive Landscape (cap: +/- 20 pts)

The base competitive score counts competitors. The refinement evaluates **differentiation quality** - does this drug have real advantages over existing treatments?

| Refinement Factor | Condition | Points | Rationale |
|-------------------|-----------|--------|-----------|
| **High-Impact Advantages** | ≥ 3 high-impact | +8 | Strong differentiation across multiple axes |
| | 2 high-impact | +5 | |
| | 1 high-impact | +3 | |
| **Advantage Breadth** | ≥ 3 categories (dosing, safety, cost, etc.) | +4 | Broad differentiation |
| | 2 categories | +2 | |
| **Safety Advantage Score** | ≥ 0.5 (much safer than SOC) | +8 | Major safety differentiation |
| | 0.2 to 0.49 | +4 | Somewhat safer |
| | -0.2 to 0.19 | 0 | Comparable safety |
| | -0.5 to -0.21 | -5 | Worse safety profile |
| | < -0.5 | -10 | Significantly worse safety |

*Data sources: `ComparativeAdvantage` list and `SideEffectComparison` from comparative analyzer*

---

### 6.4 Development Feasibility Score (Weight: 15%)

Evaluates how practical it is to develop the drug for the new indication.

#### Base Formula

```
Base Feasibility Score = Starting Score (50) + Safety Data + Regulatory Pathway
                       + Patent Status + Orphan Drug Potential

Starting Score: 50 points
Maximum Score: 100 points
```

#### Base Factor Breakdown

| Factor | Max Points | Calculation |
|--------|------------|-------------|
| **Safety Data** | +20 | Based on FDA safety profile |
| **Regulatory Pathway** | +15 | Based on existing labeling |
| **Patent Status** | +15 | Based on patent expiration |
| **Orphan Drug Potential** | +10 | If orphan drug criteria met |

#### Safety Data Scoring

| Safety Evidence | Points | Source |
|-----------------|--------|--------|
| FDA safety data available (OpenFDA) | +20 | Established safety profile |
| No FDA safety data | 0 | Unknown safety profile |

#### Regulatory Pathway Scoring

| Pathway Evidence | Points | Interpretation |
|------------------|--------|----------------|
| Existing FDA labeling (DailyMed/OpenFDA labels) | +15 | 505(b)(2) pathway potential |
| Some regulatory data | +5 | Standard pathway |
| No regulatory data | +5 | Standard pathway expected |

#### Patent Status Scoring

| Patent Status | Points | Interpretation |
|---------------|--------|----------------|
| Expired | +15 | Generic entry possible |
| Expiring soon | +10 | Near-term opportunity |
| Active/Unknown | 0 | Potential IP barriers |

#### Orphan Drug Potential

| Orphan Drug Status | Points |
|--------------------|--------|
| Meets orphan drug criteria | +10 |
| Does not qualify | 0 |

#### Enhanced Refinement: Development Feasibility (cap: +/- 20 pts)

The refinement uses safety comparison data and scientific readiness indicators to adjust how feasible development really is:

| Refinement Factor | Condition | Points | Rationale |
|-------------------|-----------|--------|-----------|
| **Safety for Development** | Safety advantage ≥ 0.3 | +7 | Fewer side effects = easier regulatory path, lower dropout |
| | Safety advantage 0 to 0.29 | +2 | |
| | Safety advantage < 0 | -4 | More side effects than SOC = harder development |
| **Biomarker Trial Design** | ≥ 3 biomarkers | +7 | Enables enrichment strategy, smaller/faster trials |
| | 1-2 biomarkers | +3 | Some enrichment possible |
| **Preclinical Models** | ≥ 3 models | +6 | Strong preclinical package for IND filing |
| | 1-2 models | +3 | |
| | 0 models | -2 | More preclinical work needed |
| **Selectivity Profile** | "selective" drug | +3 | Selective drugs have cleaner safety profiles |
| | "non-selective" drug | -2 | Off-target effects likely |

*Data sources: `SideEffectComparison` and `ScientificDetails`*

---

### 6.5 Overall Score Calculation

The final composite score combines all four dimensions with their respective weights:

```
Final Dimension Score = Base Score + Refinement (capped at +/- 20)
Final Dimension Score = clamp(0, 100)

Overall Score = (Scientific × 0.40) + (Market × 0.25)
             + (Competitive × 0.20) + (Feasibility × 0.15)
```

The refinement cap of +/- 20 per dimension means the maximum overall score shift from refinement is approximately +/- 20 points (when all dimensions shift in the same direction), which is significant enough to change rankings meaningfully but only when the enhanced data strongly supports it.

### Scoring Example (with Refinement)

```
Drug: Sildenafil
Indication: Pulmonary Arterial Hypertension

┌─────────────────────────────────────────────────────────────────────────────┐
│ Dimension                │ Base  │ Refine │ Final │ Weight │ Weighted      │
├─────────────────────────────────────────────────────────────────────────────┤
│ Scientific Evidence      │  72   │  +20   │  92   │  40%   │   36.8       │
│  BASE FACTORS:                                                             │
│  ├─ Evidence Quantity    │  20   │        │       │        │  10+ items    │
│  ├─ Source Diversity     │  16   │        │       │        │  4 sources    │
│  ├─ Clinical Phase       │  20   │        │       │        │  Phase 3      │
│  ├─ Evidence Quality     │   8   │        │       │        │  0.53 avg     │
│  └─ Mechanistic Support  │   8   │        │       │        │  2+ items     │
│  REFINEMENT FACTORS:                                                       │
│  ├─ Binding Affinity     │       │   +8   │       │        │  3.9 nM       │
│  ├─ Pathway Relevance    │       │   +5   │       │        │  4 pathways   │
│  ├─ Publication Quality  │       │   +3   │       │        │  200+ cites   │
│  ├─ Mechanistic Rationale│       │   +4   │       │        │  PDE5→cGMP    │
│  └─ Biomarker Avail.     │       │   +4   │       │        │  3 biomarkers │
│                          │       │(+24→+20 capped)│        │              │
├─────────────────────────────────────────────────────────────────────────────┤
│ Market Opportunity       │  65   │  +19   │  84   │  25%   │   21.0       │
│  BASE: Market Size=20, CAGR=10, Unmet Need=20, Pricing=15                 │
│  REFINEMENT:                                                               │
│  ├─ Segment Unmet Need   │       │   +8   │       │        │  very_high    │
│  ├─ Segment Growth       │       │   +4   │       │        │  12% CAGR     │
│  └─ Segment Competition  │       │   +7   │       │        │  low          │
├─────────────────────────────────────────────────────────────────────────────┤
│ Competitive Landscape    │  35   │  +11   │  46   │  20%   │    9.2       │
│  BASE: 80 - 25(competitors) - 20(big pharma)                              │
│  REFINEMENT:                                                               │
│  ├─ High-Impact Advant.  │       │   +5   │       │        │  2 high       │
│  ├─ Advantage Breadth    │       │   +2   │       │        │  2 categories │
│  └─ Safety Advantage     │       │   +4   │       │        │  score: 0.3   │
├─────────────────────────────────────────────────────────────────────────────┤
│ Development Feasibility  │  70   │  +20   │  90   │  15%   │   13.5       │
│  BASE: 50 + 20(FDA safety) + 0(patent)                                    │
│  REFINEMENT:                                                               │
│  ├─ Safety for Dev.      │       │   +7   │       │        │  score: 0.3   │
│  ├─ Biomarker Trial      │       │   +7   │       │        │  3 biomarkers │
│  ├─ Preclinical Models   │       │   +3   │       │        │  2 models     │
│  └─ Selectivity          │       │   +3   │       │        │  41x selective│
│                          │       │(+20 capped)    │        │              │
├─────────────────────────────────────────────────────────────────────────────┤
│ OVERALL (before refine)  │       │        │       │        │   62.6       │
│ OVERALL (after refine)   │       │        │       │        │   80.5  HIGH │
│ Score improvement: +17.9 from enhanced analysis                            │
└─────────────────────────────────────────────────────────────────────────────┘

Note: Sildenafil (as Revatio) IS an approved PAH drug - the high refined score
correctly reflects this validated opportunity.
```

### Data Completeness

Each dimension also tracks data completeness (0-1 scale). Refinement adds +0.05 to each dimension's completeness:

| Dimension | Full Data | Partial Data | No Data |
|-----------|-----------|--------------|---------|
| Scientific | 1.0 (10+ items) | count/10 | 0 |
| Market | 0.9 (API data) | 0.3 (estimates) | 0.3 |
| Competitive | 0.9 (full data) | 0.3 (inferred) | 0.3 |
| Feasibility | 0.8 (patent data) | 0.5 (partial) | 0.5 |

### Refinement Transparency

All refinement data is stored transparently in each dimension's `factors` dict:
- `_base_score`: The original score before refinement
- `_refinement_total`: The total adjustment applied (capped at +/- 20)
- `_ref_<factor_name>`: Individual refinement factor values (e.g., `_ref_binding_affinity: 8`)

This allows the frontend to show both base and refined scores for full transparency.

---

## 7. Free Market Data Integration

### Overview

The platform provides comprehensive market analysis **without requiring paid data sources**. This is achieved through a 3-tier fallback system.

### Data Source Hierarchy

```
┌─────────────────────────────────────────────────────────────────┐
│                    Market Data Fallback Chain                    │
│                                                                  │
│   TIER 1: Premium APIs (if configured)                          │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ IQVIA, Evaluate Pharma, Cortellis, etc.                 │   │
│   │ (Enterprise subscriptions - not required)               │   │
│   └─────────────────────────────────────────────────────────┘   │
│                         │ Not available                         │
│                         ▼                                       │
│   TIER 2: Free Epidemiology APIs                                │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ WHO Global Health Observatory                            │   │
│   │   - Disease burden (DALYs)                               │   │
│   │   - Mortality rates                                      │   │
│   │   - ICD-10 code mapping                                  │   │
│   │                                                          │   │
│   │ Wikidata SPARQL                                          │   │
│   │   - Global prevalence                                    │   │
│   │   - Patient populations                                  │   │
│   │   - Incidence rates                                      │   │
│   │                                                          │   │
│   │ Europe PMC                                               │   │
│   │   - Literature-derived epidemiology                      │   │
│   │   - Prevalence mentions in abstracts                     │   │
│   └─────────────────────────────────────────────────────────┘   │
│                         │ API unavailable                       │
│                         ▼                                       │
│   TIER 3: Built-in Estimates                                    │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ 50+ therapeutic areas with:                              │   │
│   │   - Market size ($ billions)                             │   │
│   │   - CAGR (%)                                             │   │
│   │   - Patient population (millions)                        │   │
│   │   - Unmet need score                                     │   │
│   │   - Pricing potential                                    │   │
│   │                                                          │   │
│   │ Sources: GBD 2023, WHO Reports, Public Market Data       │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Built-in Therapeutic Areas (50+)

| Category | Indications |
|----------|-------------|
| **Oncology** | Cancer, Breast cancer, Lung cancer, Colorectal cancer, Prostate cancer, Liver cancer, Pancreatic cancer, Leukemia, Lymphoma, Melanoma, Brain cancer |
| **Neurology** | Alzheimer's, Parkinson's, Multiple Sclerosis, Epilepsy, Migraine, ALS, Huntington's, Neuropathy, Stroke, Dementia |
| **Psychiatry** | Depression, Anxiety, Schizophrenia, Bipolar disorder, PTSD, ADHD, OCD |
| **Autoimmune** | Rheumatoid Arthritis, Lupus, Crohn's disease, Ulcerative colitis, Psoriasis, Eczema, Ankylosing spondylitis |
| **Cardiovascular** | Hypertension, Heart failure, Atrial fibrillation, Coronary artery disease, DVT, Pulmonary embolism |
| **Respiratory** | Asthma, COPD, Pulmonary fibrosis, Pulmonary hypertension, Cystic fibrosis |
| **Metabolic** | Diabetes (Type 1 & 2), Obesity, Hyperlipidemia, Gout, NAFLD/NASH, Thyroid disorders |
| **Infectious** | HIV, Hepatitis (B & C), Tuberculosis, Malaria, COVID-19, Influenza, Pneumonia |
| **Other** | Chronic kidney disease, Pain, Osteoporosis, Endometriosis, Macular degeneration, Glaucoma |

---

## 8. Smart Indication Matching

### Overview

The platform uses sophisticated matching algorithms to correctly identify market data for medical terms, abbreviations, and compound conditions.

### 6-Step Matching Algorithm

```
┌─────────────────────────────────────────────────────────────────┐
│                    Indication Matching Pipeline                  │
│                                                                  │
│   Input: "T2DM with diabetic nephropathy"                       │
│                                                                  │
│   Step 1: Abbreviation Lookup                                   │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Check ABBREVIATION_MAP (60+ entries)                     │   │
│   │ "T2DM" → "type 2 diabetes"                               │   │
│   │ Result: MATCH FOUND → return diabetes estimates          │   │
│   └─────────────────────────────────────────────────────────┘   │
│                         │ No match                              │
│                         ▼                                       │
│   Step 2: Exact Substring Match                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ for key in MARKET_ESTIMATES:                             │   │
│   │     if key in indication_lower:                          │   │
│   │         return estimates[key]                            │   │
│   └─────────────────────────────────────────────────────────┘   │
│                         │ No match                              │
│                         ▼                                       │
│   Step 3: Reverse Match                                         │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ for key in MARKET_ESTIMATES:                             │   │
│   │     if indication_lower in key:                          │   │
│   │         return estimates[key]                            │   │
│   └─────────────────────────────────────────────────────────┘   │
│                         │ No match                              │
│                         ▼                                       │
│   Step 4: Roman Numeral Normalization                           │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ "Type II" → "Type 2"                                     │   │
│   │ "Phase III" → "Phase 3"                                  │   │
│   └─────────────────────────────────────────────────────────┘   │
│                         │ No match                              │
│                         ▼                                       │
│   Step 5: Word-based Jaccard Similarity                         │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Calculate word overlap between indication and keys       │   │
│   │ similarity = |common_words| / max(|words1|, |words2|)   │   │
│   │ Threshold: 50% overlap required                          │   │
│   └─────────────────────────────────────────────────────────┘   │
│                         │ No match                              │
│                         ▼                                       │
│   Step 6: Category-based Fallback                               │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ "tumor" → cancer                                         │   │
│   │ "carcinoma" → cancer                                     │   │
│   │ "hepatic" → hepatitis                                    │   │
│   │ "renal" → chronic kidney disease                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                         │ No match                              │
│                         ▼                                       │
│   Return DEFAULT_ESTIMATES                                      │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Medical Abbreviation Map (60+ entries)

```python
ABBREVIATION_MAP = {
    # Diabetes
    "t2dm": "type 2 diabetes",
    "t1dm": "type 1 diabetes",
    "niddm": "type 2 diabetes",
    "iddm": "type 1 diabetes",

    # Oncology
    "nsclc": "lung cancer",
    "sclc": "lung cancer",
    "hcc": "liver cancer",
    "crc": "colorectal cancer",
    "rcc": "kidney cancer",
    "aml": "leukemia",
    "cml": "leukemia",
    "dlbcl": "lymphoma",
    "gbm": "brain cancer",

    # Autoimmune
    "ra": "rheumatoid arthritis",
    "sle": "lupus",
    "ibd": "inflammatory bowel disease",
    "uc": "ulcerative colitis",
    "cd": "crohn's disease",

    # Neurological
    "ms": "multiple sclerosis",
    "als": "amyotrophic lateral sclerosis",
    "ad": "alzheimer",
    "pd": "parkinson",

    # Cardiovascular
    "chf": "heart failure",
    "af": "atrial fibrillation",
    "cad": "coronary artery disease",
    "pah": "pulmonary hypertension",

    # Respiratory
    "copd": "copd",
    "ipf": "pulmonary fibrosis",
    "cf": "cystic fibrosis",

    # Metabolic
    "nafld": "fatty liver",
    "nash": "fatty liver",
    "ckd": "chronic kidney disease",

    # Infectious
    "hiv": "hiv",
    "hcv": "hepatitis c",
    "hbv": "hepatitis b",
    "tb": "tuberculosis",

    # Psychiatry
    "mdd": "depression",
    "gad": "anxiety",
    "ptsd": "post-traumatic stress",
    "adhd": "attention deficit disorder",
    # ... 60+ total entries
}
```

---

## 9. Workflow Orchestration

### LangGraph Workflow

```
┌─────────────────────────────────────────────────────────────────┐
│                    LangGraph Workflow                            │
│                                                                  │
│      START                                                       │
│        │                                                         │
│        ▼                                                         │
│  ┌───────────────┐                                              │
│  │  initialize   │  • Set timestamp                             │
│  │    search     │  • Initialize 18-agent progress tracking     │
│  │               │  • Prepare agent list                        │
│  └───────┬───────┘                                              │
│          │                                                       │
│          ▼                                                       │
│  ┌───────────────┐                                              │
│  │  run_agents   │  • Execute 18 agents in parallel             │
│  │   parallel    │  • asyncio.gather() for concurrency          │
│  │               │  • WebSocket progress updates                │
│  └───────┬───────┘                                              │
│          │                                                       │
│          ▼                                                       │
│  ┌───────────────┐                                              │
│  │   aggregate   │  • Combine evidence from all agents          │
│  │   evidence    │  • Deduplicate by indication                 │
│  │               │  • Total: 100-400+ evidence items            │
│  └───────┬───────┘                                              │
│          │                                                       │
│          ▼                                                       │
│  ┌───────────────┐                                              │
│  │ 4D composite  │  • Scientific Evidence scoring               │
│  │   scoring     │  • Market Opportunity scoring                │
│  │  (base pass)  │  • Competitive Landscape scoring             │
│  │               │  • Development Feasibility scoring           │
│  │               │  • Fetch free market data (WHO/Wikidata)     │
│  └───────┬───────┘                                              │
│          │                                                       │
│          ▼                                                       │
│  ┌───────────────┐                                              │
│  │   analyze     │  • Compare vs standard of care treatments    │
│  │ comparatives  │  • Identify advantages (dosing, safety, etc) │
│  │               │  • Target market segment analysis            │
│  │               │  • Scientific mechanism extraction           │
│  └───────┬───────┘                                              │
│          │                                                       │
│          ▼                                                       │
│  ┌───────────────┐                                              │
│  │   refine      │  • Adjust scores with enhanced data          │
│  │   scores      │  • +/-20 cap per dimension                   │
│  │               │  • Re-sort by refined overall score          │
│  │               │  • Graceful fallback if no enhanced data     │
│  └───────┬───────┘                                              │
│          │                                                       │
│          ▼                                                       │
│  ┌───────────────┐                                              │
│  │  synthesize   │  • Call LLM Factory                          │
│  │   results     │  • Generate AI analysis                      │
│  │               │  • Structured markdown output                │
│  └───────┬───────┘                                              │
│          │                                                       │
│          ▼                                                       │
│  ┌───────────────┐                                              │
│  │   finalize    │  • Calculate execution time                  │
│  │   results     │  • Log summary                               │
│  │               │  • Return final state                        │
│  └───────┬───────┘                                              │
│          │                                                       │
│          ▼                                                       │
│        END                                                       │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 10. Decision Rules Engine

### Overview

The Decision Rules Engine (`backend/app/decision/rules_engine.py`) applies strategic pharma heuristics on top of agent data to automatically flag high-value opportunities. These flags appear in chat responses and PDF reports.

### Rule Categories

```
┌─────────────────────────────────────────────────────────────────┐
│                    Decision Rules Engine                          │
│                                                                  │
│   Input: Enhanced opportunity data (agents + scoring + market)   │
│                                                                  │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Rule 1: WHITESPACE DETECTION                             │   │
│   │   Condition: High disease burden + low clinical trial    │   │
│   │              activity for the drug-indication pair       │   │
│   │   Output: "Underexplored therapeutic opportunity"        │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Rule 2: BIOSIMILAR OPPORTUNITY                           │   │
│   │   Condition: Biologic drug with patent expiry within     │   │
│   │              2 years or already expired                   │   │
│   │   Output: "Biosimilar entry window open"                 │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Rule 3: FORMULATION GAP                                  │   │
│   │   Condition: Drug available orally but competitors are   │   │
│   │              injection-only for this indication           │   │
│   │   Output: "Reformulation opportunity"                    │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Rule 4: GEOGRAPHIC ARBITRAGE                             │   │
│   │   Condition: High import volume for API + no local       │   │
│   │              manufacturing in target region               │   │
│   │   Output: "Local production opportunity"                 │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Rule 5: UNMET NEED ALERT                                 │   │
│   │   Condition: Unmet need score > 75 AND < 3 competitors   │   │
│   │   Output: "High unmet need with low competition"         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│   Output: List of opportunity flags appended to synthesis       │
└─────────────────────────────────────────────────────────────────┘
```

### Integration Points

- **Chat responses**: Decision flags appear as a "Decision Intelligence Flags" section in the synthesis
- **PDF reports**: Flags included in the executive summary and opportunity deep dives
- **Full pipeline**: Runs after `analyze_comparatives` and feeds into `synthesize`

### Regulatory Pathway Advisor

The Regulatory Pathway Advisor (`backend/app/decision/regulatory_advisor.py`) is a rules-based system that recommends FDA regulatory pathways for each drug repurposing opportunity.

#### Pathway Recommendations

| Pathway | Criteria | Timeline | Key Benefit |
|---------|----------|----------|-------------|
| **505(b)(2)** | Drug has existing FDA labeling for another indication | 2-3 years | Abbreviated approval, can reference existing safety data |
| **Fast Track** | Targets serious/life-threatening condition (32+ keywords: cancer, HIV, Alzheimer's, heart failure, etc.) | Standard + expedited review | Rolling review, more frequent FDA meetings |
| **Orphan Drug** | Targets rare disease (25+ keywords: rare, orphan, muscular dystrophy, cystic fibrosis, etc.) | Standard | 7-year market exclusivity, tax credits, fee waivers |
| **Breakthrough Therapy** | Substantial improvement over existing treatments + preliminary clinical evidence | Standard + priority review | Intensive FDA guidance, rolling review |
| **Standard NDA/BLA** | Default pathway when no special criteria met | 4-6 years | Full approval pathway |

#### Output Structure

```
{
    "recommended_pathway": "505(b)(2)",
    "timeline_estimate": "2-3 years",
    "cost_estimate": "$50M-$100M",
    "eligibility_flags": {
        "fast_track": true,
        "orphan_drug": false,
        "breakthrough": false
    }
}
```

#### Frontend Integration

- **RegulatoryPathway.jsx** (`components/results/RegulatoryPathway.jsx`): Displays pathway recommendation cards with timeline and cost estimates for each drug-indication pair
- **StrategicBrief.jsx** (`components/results/StrategicBrief.jsx`): Executive-level investment summary with GO / INVESTIGATE / NO-GO recommendation:

| Decision | Score Threshold | Meaning |
|----------|----------------|---------|
| **GO** | Overall score ≥ 70 | Strong opportunity — proceed with development planning |
| **INVESTIGATE** | Score 50-69 | Promising but needs more data — conduct targeted studies |
| **NO-GO** | Score < 50 | Weak opportunity — deprioritize or reconsider |

The Strategic Brief also includes development timeline estimates, cost ranges, top 3 opportunities summary, and key risk factors extracted from the synthesis.

---

## 11. Validation & Evaluation Strategy

### Known Drug Validation

| Drug | Original Indication | Known Repurposed Use | System Detection |
|------|---------------------|----------------------|------------------|
| Sildenafil | Angina | ED, Pulmonary hypertension | Detected in top 3 |
| Thalidomide | Morning sickness | Multiple myeloma, leprosy | Detected in top 5 |
| Metformin | Type 2 diabetes | Cancer (research phase) | Detected with high evidence |
| Aspirin | Pain/fever | Cardiovascular prevention | Detected in top 3 |
| Minoxidil | Hypertension | Hair loss | Detected |

### Performance Metrics

| Metric | Value |
|--------|-------|
| Average Search Time | 20-40 seconds |
| Evidence Items per Search | 100-400 |
| Parallel Agent Execution | 18 concurrent |
| Data Sources Queried | 21 biomedical databases |
| Cache Hit Response | <100ms |
| Market Coverage | 50+ therapeutic areas |
| Abbreviation Recognition | 60+ terms |

---

## 12. API Reference

### REST Endpoints

#### Chat (Primary Interface)
```
POST /api/chat/message
{
    "message": "What are the biggest unmet needs in oncology?",
    "conversation_id": "conv-123",
    "conversation_history": [...],
    "uploaded_file_ids": []
}

Response: ConversationResponse with:
- response_type: "analysis" | "table" | "chart" | "clarification" | "general"
- content: Markdown-formatted text
- tables: [{columns: [...], rows: [...]}]
- charts: [{type, labels, datasets}]
- pdf_url: Download link (if report generated)
- suggestions: ["Follow-up question 1", ...]
- agent_activities: [{agent, status, duration}]
```

#### Search Drug (Pipeline)
```
POST /api/search
{
    "drug_name": "Metformin",
    "context": {},
    "force_refresh": false,
    "session_id": "session-123"
}

Response: SearchResponse with:
- ranked_indications (basic scoring)
- enhanced_indications (4D composite scoring)
- all_evidence
- synthesis (LLM analysis)
- execution_time
```

#### File Upload
```
POST /api/files/upload                    → Upload PDF, returns file_id + summary
GET  /api/files/{file_id}/summary         → Get file summary
GET  /api/files                           → List uploaded files
```

#### Export
```
POST /api/export/pdf                      → Full drug analysis PDF report
POST /api/export/opportunity-pdf          → Single-opportunity mini report
POST /api/export/excel                    → 4-sheet Excel report (Summary, Opportunities, Evidence, Market)
POST /api/export/json                     → JSON data export
```

#### Report Archival
```
GET  /api/reports                         → List all archived reports
GET  /api/reports/drug/{drug_name}        → Reports for specific drug
GET  /api/reports/{report_id}             → Report metadata
GET  /api/reports/{report_id}/download    → Download report file (PDF/Excel)
DELETE /api/reports/{report_id}           → Delete archived report
```

#### Conversation Management
```
GET  /api/chat/conversations              → List all conversations (sidebar)
GET  /api/chat/conversations/{id}         → Full conversation with messages
DELETE /api/chat/conversations/{id}       → Delete conversation
```

#### Integrations
```
GET  /api/integrations                    → List all data sources
POST /api/integrations/{id}/enable        → Enable integration
POST /api/integrations/{id}/disable       → Disable integration
PUT  /api/integrations/{id}/configure     → Set API key
```

#### Drug Comparison
```
POST /api/compare
{
    "drug_names": ["Metformin", "Aspirin"]    // 2-3 drug names (must have cached results)
}

Response: CompareResponse with:
- drugs: [{drug_name, cached, indication_count, evidence_count, scores: {overall, scientific_evidence, market_opportunity, competitive_landscape, development_feasibility}, indications: [...]}]
- overlapping_indications: ["cancer", "diabetes", ...]
- unique_indications: {"Metformin": [...], "Aspirin": [...]}
- comparison_summary: "Compared 2 drugs..."
```

#### Drug Quick Lookup
```
GET /api/drug-info/{drug_name}

Response: DrugInfoResponse with:
- drug_name, generic_name, brand_names[], drug_class
- mechanism, approved_indications[], manufacturer, route
- Uses OpenFDA API with 24hr local cache (data/cache/drug_info/)
```

#### Market Analysis
```
POST /api/market/analyze
{
    "drug_name": "Metformin",
    "indications": ["Diabetes", "Cancer"],
    "include_competitors": true,
    "max_indications": 10
}

Response: MarketAnalysisResponse with per-indication:
- estimated_market_size_usd, patient_population_global, patient_population_us
- cagr_percent, unmet_need_score, existing_treatments_count
- average_treatment_cost_usd, potential_price_premium
- geographic_hotspots[], key_competitors[]
```

#### Authentication
```
POST /api/auth/register                   → User registration (email, password, fullName, username)
POST /api/auth/login                      → JWT login (returns access token)
GET  /api/auth/me                         → Current user profile (requires JWT)
GET  /api/auth/status                     → Auth system status check
POST /api/auth/change-password            → Change password (requires JWT)
```

#### Cache Operations
```
POST /api/search/cache/clear              → Clear all cache
GET  /api/search/cache/stats              → Cache statistics
DELETE /api/search/cache/{drug_name}      → Clear cache for specific drug
```

### WebSocket

```
Connect: ws://localhost:8000/ws/{session_id}

Message Types:
- connection: Session established
- agent_progress: Individual agent status with EY display names
    {agent_name, display_name, status, message, data}
- workflow_status: Current stage
- complete: Search finished
- error: Agent or workflow error
```

---

## 13. Frontend Architecture

### Pages

| Page | Route | Description |
|------|-------|-------------|
| **Chat** | `/chat` (default) | **Primary interface** — conversational AI with rich responses, 10 welcome suggestions, conversation sidebar with persistence |
| Dashboard | `/dashboard` | Overview with recent searches, quick actions |
| Search | `/search` | Drug search with 7 Worker Agent groups (collapsible to 18 individual sources) |
| Results | `/results/:drug` | Detailed results with 4D scores, regulatory pathway, strategic brief |
| History | `/history` | Previous searches + **Archived Reports tab** with download/delete |
| Saved | `/saved` | Saved opportunities |
| **Compare** | `/compare` | Compare 2-3 drugs side-by-side with 4D scores, overlapping/unique indications, AI summary |
| **Login** | `/login` | User authentication — login/register toggle, email + password + profile fields |
| Settings | `/settings` | Account profile, notifications, privacy, data & storage (cache clear, history management) |
| Integrations | `/integrations` | Data source configuration (21 sources across 6 categories), enable/disable agents, API key management |
| **Architecture** | `/architecture` | Interactive system architecture page with animated hero, system overview diagram, data flow timeline, 4D scoring visualization, agent pipeline, and tech stack display |

### State Management (Zustand)

```javascript
{
  // Persisted state (survives page reload via localStorage)
  user: null,                     // User profile (JWT auth)
  searchHistory: [],              // Last 50 searches with drug names and scores
  savedOpportunities: [],         // Bookmarked drug-indication opportunities
  sidebarCollapsed: false,        // Sidebar visibility toggle
  theme: 'dark',                  // 'dark' or 'light' (theme toggle)

  // Chat state
  conversations: [],              // List of {id, title, created_at, messages[]}
  activeConversationId: null,
  uploadedFiles: [],              // {id, name, status, size}
  agentActivities: [],            // Live agent status during processing

  // Session state (cleared on reload)
  currentSearch: null,
  agentProgress: {},              // 18 agents tracked (7 EY groups)
  activeTab: 'opportunities',     // Current results tab
  selectedIndication: null,       // Currently viewed indication detail

  // Actions
  createConversation: () => {...},
  addMessage: (conversationId, message) => {...},
  setAgentActivity: (activities) => {...},
  addUploadedFile: (file) => {...},
  setUser: (user) => {...},
  addToHistory: (search) => {...},
  deleteFromHistory: (drugName, timestamp) => {...},
  clearHistory: () => {...},
  setAgentProgress: (progress) => {...},
  toggleSidebar: () => {...},
  toggleTheme: () => {...},
}
```

### Frontend Components

#### Common/Shared Components

| Component | File | Purpose |
|-----------|------|---------|
| `Button` | `components/common/Button.jsx` | Styled button with variants |
| `Card` | `components/common/Card.jsx` | Dark-themed card container |
| `Badge` | `components/common/Badge.jsx` | Status/label badge |
| `Modal` | `components/common/Modal.jsx` | Animated modal dialog |
| `Tooltip` | `components/common/Tooltip.jsx` | Hover tooltip |
| `Skeleton` | `components/common/Skeleton.jsx` | Loading skeleton placeholder |
| `ProgressBar` | `components/common/ProgressBar.jsx` | Animated progress indicator |
| `Tabs` | `components/common/Tabs.jsx` | Tab navigation component |
| `SearchInput` | `components/common/SearchInput.jsx` | Styled search input |
| `DataTable` | `components/common/DataTable.jsx` | Sortable, filterable data table |
| `EmptyState` | `components/common/EmptyState.jsx` | Consistent empty state UI |
| `ReportPreviewModal` | `components/common/ReportPreviewModal.jsx` | Report preview before download |
| `CommandPalette` | `components/common/CommandPalette.jsx` | Global Ctrl+K command/search palette |
| `ShortcutsModal` | `components/common/ShortcutsModal.jsx` | Keyboard shortcuts reference modal |
| `OnboardingTour` | `components/common/OnboardingTour.jsx` | 5-step first-time user walkthrough |
| `NotificationCenter` | `components/common/NotificationCenter.jsx` | Toast notifications + notification dropdown |

#### Search Components

| Component | File | Purpose |
|-----------|------|---------|
| `SearchBox` | `components/search/SearchBox.jsx` | Drug name input with recent searches |
| `SearchProgress` | `components/search/SearchProgress.jsx` | 7 EY Worker Agent groups with live status |
| `AgentStatus` | `components/search/AgentStatus.jsx` | Individual agent status indicator |
| `DrugPreviewCard` | `components/search/DrugPreviewCard.jsx` | Drug type-ahead preview (appears at ≥3 chars) |

#### Results Components

| Component | File | Purpose |
|-----------|------|---------|
| `RegulatoryPathway` | `components/results/RegulatoryPathway.jsx` | FDA pathway recommendation cards with timeline/cost |
| `StrategicBrief` | `components/results/StrategicBrief.jsx` | Executive GO/INVESTIGATE/NO-GO recommendation |

#### Visualization Components

| Component | File | Purpose |
|-----------|------|---------|
| `SourceDistribution` | `components/visualizations/SourceDistribution.jsx` | Evidence source distribution chart |
| `RadarChart` | `components/visualizations/RadarChart.jsx` | Multi-dimensional radar/spider chart |
| `EvidenceGraph` | `components/visualizations/EvidenceGraph.jsx` | Interactive evidence network graph (SVG) |

#### Layout Components

| Component | File | Purpose |
|-----------|------|---------|
| `Sidebar` | `components/layout/Sidebar.jsx` | Main navigation sidebar |
| `Header` | `components/layout/Header.jsx` | Top bar with search, notifications, theme toggle |
| `MobileNav` | `components/layout/MobileNav.jsx` | Mobile bottom navigation |
| `Breadcrumbs` | `components/layout/Breadcrumbs.jsx` | Navigation breadcrumbs |

---

## 14. UX Features

### Command Palette (Ctrl+K)

**File:** `components/common/CommandPalette.jsx`

A global keyboard-driven command palette (similar to VS Code's Cmd+K) for fast navigation and search:

- **Navigation commands**: Jump to any page (Chat, Dashboard, Search, History, Saved, Settings, Integrations, Compare)
- **Action commands**: Analyze a Drug, New Conversation
- **Search**: Fuzzy-filters recent searches (last 5) and saved opportunities (last 5)
- **Keyboard navigation**: ↑↓ arrows to navigate, Enter to select, Esc to close
- **Grouped results**: Commands organized by type (Actions, Pages, Recent Searches, Saved Items)

### Keyboard Shortcuts

**Files:** `layouts/MainLayout.jsx`, `components/common/ShortcutsModal.jsx`

Global shortcuts available throughout the application:

| Shortcut | Action |
|----------|--------|
| `Ctrl+K` | Open Command Palette |
| `Ctrl+/` | Focus chat input |
| `Ctrl+Shift+N` | New drug search |
| `Ctrl+Shift+D` | Go to Dashboard |
| `Ctrl+Shift+H` | Go to History |
| `?` | Open keyboard shortcuts help (when not in text input) |
| `Esc` | Close any open modal |

### Onboarding Tour

**File:** `components/common/OnboardingTour.jsx`

A 5-step interactive walkthrough shown on first visit:

| Step | Title | Description |
|------|-------|-------------|
| 1 | Welcome | Introduction to Repurpose.AI |
| 2 | AI Assistant | How to use the chat interface |
| 3 | Drug Search Pipeline | How the 18-agent search works |
| 4 | Command Palette | Ctrl+K for quick navigation |
| 5 | Export & Reports | PDF/Excel export capabilities |

- Appears 1 second after first app load
- Can be skipped or stepped through with progress dots
- Completion persisted to `localStorage['repurpose-ai-tour-seen']`

### Notification & Toast System

**File:** `components/common/NotificationCenter.jsx`

Two-part notification system:

1. **Toast Notifications** (bottom-right corner):
   - Auto-dismissing (default 5 seconds)
   - Maximum 3 visible at once
   - Types: `info`, `success`, `warning`, `error`

2. **Notification Center** (bell icon dropdown in header):
   - Persistent notification history (max 50)
   - Unread count badge
   - Mark all as read functionality

**Global API:**
```javascript
import { notify } from '../components/common/NotificationCenter';

notify({
  title: 'Export Complete',
  message: 'Your PDF report is ready for download',
  type: 'success',
  duration: 5000
});
```

### Drug Preview Card

**File:** `components/search/DrugPreviewCard.jsx`

Appears below the search box when the user types ≥ 3 characters:

- Shows whether the drug was previously searched (from `searchHistory`)
- Displays count of saved opportunities for that drug
- Shows basic drug class information from OpenFDA
- Animated appearance/disappearance

### Evidence Graph Visualization

**File:** `components/visualizations/EvidenceGraph.jsx`

Interactive SVG network graph (700×500) visualizing drug-indication-evidence relationships:

```
                    ┌─── Evidence Items (outer ring) ───┐
                    │                                    │
              ┌─────┼─── Indication Nodes (top 8) ──────┼─────┐
              │     │                                    │     │
              │     └────────── Drug Node ───────────────┘     │
              │              (center)                          │
              └────────────────────────────────────────────────┘
```

- **Central node**: Drug name
- **Middle ring**: Top 8 indications arranged in circle
- **Outer ring**: Evidence items linked to indications
- **Color coding by source**: clinical_trial (blue), patent (yellow), literature (purple), web (green), IQVIA (pink), EXIM (orange), internal (gray)
- **Node size**: Proportional to relevance score
- **Interactivity**: Click to highlight connections, hover for details

### Dark/Light Theme Toggle

- Toggle available in the header
- Theme stored in Zustand state (persisted to localStorage)
- Applied via CSS class `light-theme` on document root
- Default: dark theme matching the platform's brand colors

---

## 15-21. Additional Sections

### Feature List

#### Core Platform Features
- **18-Agent Unified Pipeline** — 15 core agents + 3 EY wrappers, one brain for Search and Chat
- **7 EY Worker Agent Groups** — IQVIA, EXIM, Patent, Clinical Trials, Internal, Web Intelligence, Report Generator
- **4D Composite Scoring + Refinement** — Scientific (40%), Market (25%), Competitive (20%), Feasibility (15%) with +/-20 refinement
- **Conversational AI** — Chat-first interface with Master Agent orchestrating all agents
- **Decision Rules Engine** — Whitespace detection, biosimilar opportunity, formulation gap, geographic arbitrage, unmet need alerts
- **Smart Indication Matching** — 60+ medical abbreviations, fuzzy matching, 50+ therapeutic areas

#### Analysis & Intelligence
- **Drug Comparison** — Compare 2-3 drugs side-by-side with overlapping/unique indications and AI summary
- **Regulatory Pathway Advisor** — FDA pathway recommendations (505(b)(2), Fast Track, Orphan Drug, Breakthrough)
- **Strategic Brief** — Executive GO / INVESTIGATE / NO-GO recommendation with timeline and cost estimates
- **Drug Quick Lookup** — Fast metadata retrieval via OpenFDA (no full pipeline needed)
- **Market Analysis API** — Dedicated market intelligence with competitor tracking and geographic hotspots
- **Evidence Graph** — Interactive SVG network visualization of drug-indication-evidence relationships

#### Export & Archival
- **PDF Reports** — Dark-themed, multi-page professional reports via Playwright
- **Single-Opportunity PDF** — Mini 3-4 page report for individual drug-indication pairs
- **Excel Export** — 4-sheet workbook (Summary, Opportunities, Evidence, Market)
- **Report Archival** — Auto-archived with metadata, searchable via History page
- **JSON Export** — Raw data export for further analysis

#### User Experience
- **Command Palette (Ctrl+K)** — Global search and navigation palette
- **Keyboard Shortcuts** — 7 global shortcuts for fast navigation
- **Onboarding Tour** — 5-step interactive walkthrough for new users
- **Notification/Toast System** — Real-time notifications with persistent history
- **Drug Preview Card** — Type-ahead preview showing drug info while typing
- **Dark/Light Theme Toggle** — Switchable theme with localStorage persistence
- **Real-Time Progress** — WebSocket-based live agent activity during searches

#### Data & Persistence
- **Conversation Persistence** — Chat sessions auto-saved and loadable
- **10 Synthetic Welcome Queries** — Pre-built strategic pharma questions
- **6 Internal Documents** — Pre-loaded RAG knowledge base (cardiovascular, biosimilar, API sourcing, oncology, respiratory, CNS)
- **File Upload** — PDF upload for custom internal knowledge via ChromaDB
- **Authentication System** — JWT-based login/registration

### Caching Strategy
- JSON file-based caching with 7-day TTL (configurable)
- Per-drug cache entries in `data/cache/`
- Drug info cache (24hr TTL) in `data/cache/drug_info/`
- Force refresh option available
- Individual drug cache clearing via API

### Failure Handling
- Per-agent error isolation (one agent failing doesn't break others)
- Graceful degradation (partial results returned)
- Automatic LLM fallback (Gemini → Ollama)
- Retry logic with exponential backoff
- Frontend retry configuration (3 retries, 1s delay, retryable status codes)

### Security
- CORS configuration
- JWT authentication with password hashing
- API key management for integrations
- No PII stored in cache
- Secure file upload with type validation

### Configuration
- Environment variables via `.env`
- API URL configuration
- Rate limit settings per agent
- Cache TTL customization
- WebSocket timeout (10 minutes for long-running searches)

### Deployment
```bash
# Backend
cd backend
pip install -r requirements.txt
playwright install chromium
uvicorn app.main:app --host 0.0.0.0 --port 8000

# Frontend
cd frontend
npm install
npm run build
# Serve dist/ with nginx or similar
```

---

## 22. EY Techathon Enhancements

This section covers the major features added for the EY Techathon 6.0 Semi-Finals and Finals, transforming the platform from v3.0 to v3.3.

### 22.1 Unified Brain Architecture

**Problem:** The Drug Search pipeline (15 LangGraph agents) and Chat system (7 Master Agent workers) operated as two separate "brains" — the Search pipeline ran 15 real API agents but had no IQVIA/EXIM/WebIntel data, while Chat had access to those workers but couldn't feed their data into the scoring pipeline.

**Solution:** 3 pipeline wrapper agents that adapt Chat worker agents to the `BaseAgent` interface:

| Pipeline Wrapper | Wraps | Data Source | Evidence Type |
|-----------------|-------|-------------|---------------|
| `IQVIAPipelineAgent` | `MarketAnalyzer` | 14 therapeutic area scans | `market_data` — market size, CAGR, unmet need |
| `EXIMPipelineAgent` | `EXIMAgent` | Per-drug trade data | `trade_data` — import/export volumes, top countries |
| `WebIntelligencePipelineAgent` | `WebIntelligenceAgent` | Web search results | `clinical_guideline`, `literature`, `real_world_evidence`, `regulatory_news` |

**How it works:**
```
Before: Search → 15 agents → Score → Results  (no IQVIA/EXIM/WebIntel)
         Chat  → 7 workers → Response         (separate system)

After:  Search → 18 agents (15 + 3 wrappers) → Score → Results
         Chat  → 7 workers → Response (can also trigger same 18-agent pipeline)
```

**Frontend display:** SearchProgress shows 7 grouped Worker Agents (collapsible to see all 18 individual data sources). Uses `EY_AGENT_GROUPS` mapping in `constants.js` with `eyGroup` field on each agent.

**Key files:** `iqvia_pipeline_agent.py`, `exim_pipeline_agent.py`, `web_intelligence_pipeline_agent.py`, `nodes.py`, `websocket.py`

### 22.2 Report Archival System

**Purpose:** Automatically archive every generated report (PDF and Excel) with searchable metadata, enabling users to access historical reports.

**Architecture:**
```
Report Generated → ReportArchiveManager.archive() → Filesystem Storage
                                                    ├── data/reports/{id}.pdf
                                                    ├── data/reports/{id}.xlsx
                                                    └── data/reports/reports_metadata.json
```

**Features:**
- Filesystem-based storage with JSON metadata index
- Auto-archival triggered on every PDF/Excel export
- 5 REST API endpoints (`/api/reports`) for list, get, download, delete
- Frontend "Archived Reports" tab on History page with download and delete actions
- Metadata includes: report ID, drug name, format, file size, timestamp, indication count

**Key files:** `report_archive_manager.py`, `routes/reports.py`

### 22.3 Report Generator in Chat

**Purpose:** Users can generate full analysis reports directly from the chat interface by asking "Generate a report for Metformin."

**Flow:**
```
User: "Generate a report for Metformin"
  → Master Agent intent classification → "report_generation"
  → _run_report_agent() triggers full 18-agent LangGraph pipeline
  → Results scored and synthesized
  → PDF generated via Playwright
  → Report auto-archived
  → Download URL returned in chat response
```

**Key file:** `master_agent.py` (`_run_report_agent` method)

### 22.4 Excel Export

**Purpose:** Multi-sheet Excel reports as an alternative to PDF, useful for data analysis and further processing.

**4-Sheet Structure:**

| Sheet | Content | Styling |
|-------|---------|---------|
| **Summary** | Drug overview, total opportunities, execution time, top indication | Yellow #FFE600 headers |
| **Opportunities** | All ranked indications with 4D scores, confidence levels | Color-coded confidence |
| **Evidence** | Complete evidence items with source, type, relevance score, URL | Grouped by source |
| **Market Data** | Market size, CAGR, patient populations, unmet need scores | Conditional formatting |

**Endpoint:** `POST /api/export/excel` — accepts same data as PDF export, returns `.xlsx` file
**Auto-archived** alongside PDF reports in `data/reports/`

**Key file:** `excel_generator.py`

### 22.5 Conversation Persistence

**Purpose:** Save all chat conversations to disk so users can resume previous discussions.

**Architecture:**
```
Chat Message → ConversationManager → data/conversations/{id}.json
                                     ├── conversation metadata
                                     └── messages[] with timestamps
```

**Features:**
- JSON file-based persistence (one file per conversation)
- 3 API endpoints: list conversations, get full conversation, delete
- Chat sidebar shows conversation history with timestamps
- Auto-saved on every message exchange (both user and AI messages)
- Conversation titles auto-generated from first user message

**Key files:** `conversation_manager.py`, `routes/chat.py`

### 22.6 10 Synthetic Welcome Queries

**Purpose:** Provide diverse, pharma-strategic starter questions on the chat welcome screen to demonstrate platform capabilities and guide new users.

**Coverage areas:**
1. Oncology repurposing opportunities
2. EXIM trade data analysis
3. Patent landscape assessment
4. Biosimilar market evaluation
5. Clinical trial pipeline analysis
6. Market comparison across indications
7. FDA guidance and regulatory pathways
8. Unmet need identification
9. Competitive landscape mapping
10. Drug interaction and safety profiling

**Rendered via:** `SuggestedQueries` component in `Chat.jsx` (`WELCOME_SUGGESTIONS` array)

### 22.7 Internal Knowledge Base (6 Documents)

**Purpose:** Pre-loaded pharmaceutical reference documents that the Internal Agent can search via RAG (Retrieval-Augmented Generation).

**Documents:**

| Document | Focus Area | Chunks |
|----------|-----------|--------|
| Cardiovascular Field Insights | CV drug landscape, market trends | ~7 chunks |
| Biosimilar Assessment Report | Biosimilar market, regulatory pathways | ~7 chunks |
| API Sourcing Report | Active pharmaceutical ingredient supply chain | ~7 chunks |
| Oncology Pipeline Analysis | Cancer drug development trends | ~7 chunks |
| Respiratory Therapeutics Overview | Asthma, COPD treatment landscape | ~7 chunks |
| CNS Drug Development Report | Neurology/psychiatry drug pipeline | ~6 chunks |

**Total:** 6 documents → 41 chunks indexed in ChromaDB at startup
**Users can also upload** their own PDFs via the chat file upload feature, which adds to the same vector store.

**Key files:** `data/internal_docs/*.txt`, `internal_agent.py`

### 22.8 Architecture Visualization Page (v3.3)

**Purpose:** A dedicated interactive page showcasing the system's architecture with animated diagrams, designed to impress hackathon judges with the platform's technical depth.

**6 Sections:**

| Section | Component | Description |
|---------|-----------|-------------|
| **Hero** | `HeroSection.jsx` | Animated particle background with SVG connections, key stats (18 agents, 8 nodes, 4D scoring, 7 groups) |
| **System Overview** | `SystemOverviewSection.jsx` | Layered architecture diagram showing Frontend → API → Unified Brain → Scoring → Output, with interactive hover states |
| **Data Flow** | `DataFlowSection.jsx` | 8-step timeline from user query to results, alternating left/right layout, parallel agent burst animation |
| **4D Scoring** | `ScoringSection.jsx` | Circular progress rings for dimension weights, factor breakdowns, refinement layer visualization (base → ±20 → refined) |
| **Agent Pipeline** | `AgentsSection.jsx` | 5-tier agent display with tier descriptions, animated parallel execution visualization |
| **Tech Stack** | `TechStackSection.jsx` | 5-layer grid (Frontend, Backend, AI/ML, Data Sources (21), Infrastructure) with all technologies listed |

**Key files:** `frontend/src/pages/Architecture.jsx`, `frontend/src/components/architecture/*.jsx`

### 22.9 Integrations Page Corrections (v3.3)

**Changes:**
- Removed Gemini from data sources list — it's a synthesis LLM, not a data source
- Corrected data source count: 21 free + 4 premium showcase = 25 total displayed
- Header now shows `{totalFree}` (21) instead of `{totalCount}` (25) for the "data sources powering" subtitle
- Updated Intelligence category: renamed to "Intelligence & Knowledge" with description "Web search and internal knowledge base"
- Backend `integrations.py`: removed Gemini entry, removed API key initialization for Gemini

**Key files:** `backend/app/api/routes/integrations.py`, `frontend/src/pages/Integrations.jsx`

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Jan 2026 | Initial release with 5 agents |
| 2.0.0 | Feb 2026 | 15 agents, 4D composite scoring, free market data, 50+ indications, 60+ abbreviations |
| 2.1.0 | Feb 2026 | Added detailed scoring formula documentation for all 4 dimensions |
| 2.2.0 | Feb 2026 | Enhanced scoring with refinement layer (+/-20 per dimension) |
| 3.0.0 | Feb 2026 | **EY Techathon 6.0 - Conversational AI transformation**: Master Agent orchestrator, chat-first UI, 7 EY worker agent groups, USPTO PatentsView integration, EXIM Trade Agent, Web Intelligence Agent, Decision Rules Engine, file upload + RAG, dark-theme PDF reports, response formatter with tables/charts/suggestions |
| 3.1.0 | Feb 8, 2026 | **EY Semi-Final Enhancements**: Unified brain architecture (18 agents), 3 EY pipeline wrappers, report archival system (5 endpoints), report generator in chat, Excel export (4-sheet), conversation persistence, 10 synthetic welcome queries, 6 pre-loaded internal documents (41 ChromaDB chunks) |
| 3.2.0 | Feb 11, 2026 | **Platform Polish & New Features**: Drug comparison feature (2-3 drugs side-by-side with backend API), regulatory pathway advisor (FDA recommendations), strategic brief (GO/INVESTIGATE/NO-GO), command palette (Ctrl+K), keyboard shortcuts (7 global), onboarding tour (5-step), notification/toast system, evidence graph visualization, drug preview card, authentication system (JWT), dark/light theme toggle, drug info API (OpenFDA), market analysis API |
| 3.3.0 | Mar 2026 | **Architecture & Data Integrity**: Interactive Architecture page (6 animated sections: hero, system overview, data flow timeline, 4D scoring visualization, agent pipeline, tech stack), updated Integrations page (removed Gemini from data sources — it's a synthesis LLM, not a source; corrected to 21 data sources across 6 categories), drug comparison enhancements, settings & data management routes, updated all documentation to v3.3, comprehensive README overhaul |

---

**Documentation last updated: March 5, 2026**
**Platform version: 3.3.0**
**Built for: EY Techathon 6.0**
**Built for: EY Techathon 6.0 Semi-Finals**
