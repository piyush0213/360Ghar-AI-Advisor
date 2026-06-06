# 360 Ghar — AI Property Advisor

> A conversational AI-powered real estate search platform for Gurgaon properties. Describe your dream home in plain English — our AI understands your lifestyle, budget, and preferences to find the perfect match.

![360 Ghar Hero](docs/hero-preview.png)

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [OpenRouter Model Choice](#openrouter-model-choice)
- [Prompt Engineering Decisions](#prompt-engineering-decisions)
- [Bonus Feature: AI Clarification Engine](#bonus-feature-ai-clarification-engine)
- [Challenges Faced](#challenges-faced)
- [Future Improvements](#future-improvements)
- [Deployment](#deployment)

---

## 🏠 Project Overview

**360 Ghar AI Property Advisor** transforms property search from checkbox filtering into a natural conversation. Instead of manually selecting filters, users describe their ideal home:

> *"Need a 3BHK in Sector 57 Gurgaon under 1.2 crore, close to schools and with good sunlight."*

The system:
1. **Parses** the query using AI into structured filters
2. **Evaluates confidence** — asks a smart follow-up if the query is ambiguous
3. **Searches & ranks** 12 realistic Gurgaon properties by relevance score
4. **Generates personalized explanations** for each property match
5. **Creates live AI summaries** when viewing property details

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        USER INTERFACE                        │
│  ┌──────────┐  ┌───────────────┐  ┌──────────────────────┐  │
│  │ HeroSearch│  │ SearchPanel   │  │ PropertyGrid/Modal   │  │
│  └─────┬────┘  └───────┬───────┘  └──────────┬───────────┘  │
│        │               │                     │               │
├────────┼───────────────┼─────────────────────┼───────────────┤
│        │         STATE MANAGEMENT            │               │
│        │    ┌──────────────────────┐         │               │
│        └───►│ usePropertySearch    │◄────────┘               │
│             │   (Custom Hook)      │                         │
│             └──────────┬───────────┘                         │
│                        │                                     │
├────────────────────────┼─────────────────────────────────────┤
│                  SERVICE LAYER                               │
│  ┌─────────────────┐  │  ┌────────────────────────────────┐ │
│  │ OpenRouter AI    │◄─┤  │ Search Engine                  │ │
│  │ • parseQuery     │  └─►│ • filter()                     │ │
│  │ • genSummary     │     │ • calculateMatchScore()        │ │
│  │ • genClarify     │     │ • generateMatchReasons()       │ │
│  └─────────────────┘     └────────────────────────────────┘ │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│                     DATA LAYER                               │
│  ┌────────────────────────────────────────────────────────┐  │
│  │  properties.js — 12 Gurgaon properties with metadata   │  │
│  └────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

### Data Flow

1. **User Input** → Natural language query
2. **AI Parsing** → OpenRouter converts to structured JSON with confidence score
3. **Confidence Check** → If < 0.65, trigger Clarification Engine
4. **Search & Rank** → Local search engine scores and sorts properties
5. **Display** → Results with match scores, reasons, and AI summaries

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | Component-based UI framework |
| **Vite 8** | Fast build tool and dev server |
| **Tailwind CSS 4** | Utility-first styling |
| **Framer Motion** | Smooth animations and transitions |
| **Lucide React** | Premium SVG icon library |
| **OpenRouter API** | AI model gateway (Gemma 3 27B) |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+
- OpenRouter API key ([Get free key](https://openrouter.ai/keys))

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd ghar

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and add your OpenRouter API key

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Environment Variables

| Variable | Description |
|---|---|
| `VITE_OPENROUTER_API_KEY` | Your OpenRouter API key |

---

## 🤖 OpenRouter Model Choice

**Model:** `google/gemma-3-27b-it:free`

### Why Gemma 3 27B?

1. **Free tier** — No cost barrier for evaluation/demo
2. **Strong instruction following** — Reliably returns structured JSON
3. **Good reasoning** — Understands nuanced real estate queries
4. **Fast inference** — Sub-2s response times on free tier
5. **Multilingual** — Can handle mixed Hindi-English queries common in Indian real estate

### Alternatives Considered

- **GPT-4o-mini** — Better quality but paid
- **Llama 3.1 8B** — Faster but less accurate on complex parsing
- **Claude Haiku** — Good but free tier has rate limits

---

## 🧠 Prompt Engineering Decisions

### Prompt 1: Natural Language Parsing

**Strategy:** Zero-shot structured extraction with strict output format.

- System prompt defines exact JSON schema
- Includes concrete examples for budget conversion (crore → number)
- Requests `confidence` score (0-1) for the Clarification Engine
- Fallback handling if response isn't valid JSON
- Temperature set to 0.3 for deterministic output

### Prompt 2: Personalized Property Summary

**Strategy:** Role-based persona with data-grounded generation.

- AI plays "warm real estate advisor" role
- Prompt includes both user query AND property data
- Constrained to 2-3 sentences to prevent verbosity
- Instructed to reference specific data points (distances, prices)
- Plain text output (no markdown) for clean rendering

### Prompt 3: Clarification Question

**Strategy:** Conversational disambiguation with choice framing.

- Generates ONE focused question under 30 words
- Frames as a choice between two options (reduces cognitive load)
- Context-aware — references what's missing from the parsed query
- Feels like a real estate consultant, not a form

---

## ✨ Bonus Feature: AI Clarification Engine

### What It Does

When a user's query is vague (confidence < 65%), the system asks ONE intelligent follow-up question before searching — just like a real estate consultant would.

### Why This Feature?

1. **Demonstrates AI product thinking** — not just "use AI", but "use AI intelligently"
2. **Reduces irrelevant results** — better input = better output
3. **Feels premium** — conversational UX like ChatGPT meets real estate consulting
4. **Shows confidence-aware design** — the system knows what it doesn't know

### How It Works

```
User: "Something nice in Gurgaon"
    ↓
AI Parser: confidence = 0.4 (too vague)
    ↓
Clarification Engine: "Do you prioritize metro connectivity 
                       or proximity to schools?"
    ↓
User: "Schools are more important"
    ↓
Re-parse: "Something nice in Gurgaon. Additional preference: 
           Schools are more important"
    ↓
Refined search with school proximity weighted higher
```

### Design Decisions

- **Threshold: 0.65** — Below this, at least one critical parameter is missing
- **Single question** — Multiple questions feel like a form, not a conversation
- **Skip option** — Users can bypass clarification and search immediately
- **Answer re-parsing** — The answer is appended to the original query and re-parsed, preserving all context

---

## 🚧 Challenges Faced

1. **JSON parsing reliability** — AI sometimes returns markdown fences around JSON. Solved with aggressive cleaning (regex strip + indexOf/lastIndexOf extraction).

2. **Match scoring balance** — Initial scoring over-weighted budget, making cheap properties always rank first. Rebalanced to reward "sweet spot" pricing (70-100% of budget).

3. **Confidence calibration** — Determining what confidence threshold triggers clarification required testing with many query types. 0.65 provides good balance.

4. **CSS import ordering** — Tailwind CSS v4 with Vite plugin requires careful @import ordering. Google Fonts import must precede Tailwind import.

5. **Animation performance** — Framer Motion on 12+ cards simultaneously. Solved with staggered delays and will-change hints.

---

## 🔮 Future Improvements

1. **Map integration** — Show properties on an interactive map with sector boundaries
2. **Voice search** — Use Web Speech API for voice-to-text property queries
3. **Comparison mode** — Side-by-side property comparison with AI analysis
4. **Saved searches** — Persist queries with localStorage for returning users
5. **Chat history** — Full conversational interface with multi-turn context
6. **Real API integration** — Connect to 99acres/MagicBricks API for live data
7. **Image carousel** — Multiple property images with virtual tour links
8. **Neighborhood insights** — AI-generated area reports (safety, livability, growth)

---

## 🌐 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Set environment variable `VITE_OPENROUTER_API_KEY` in Vercel dashboard.

### Netlify

```bash
npm run build
# Deploy the `dist/` folder
```

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
RUN npm install -g serve
CMD ["serve", "-s", "dist", "-l", "3000"]
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── HeroSearch.jsx          # Hero section with conversational search
│   ├── SearchUnderstanding.jsx  # AI filter interpretation display
│   ├── PropertyCard.jsx         # Individual property card
│   ├── PropertyGrid.jsx         # Responsive property grid layout
│   ├── PropertyModal.jsx        # Property detail modal with AI summary
│   ├── ClarificationEngine.jsx  # AI follow-up question interface
│   ├── MatchScoreRing.jsx       # Animated circular score indicator
│   ├── LoadingState.jsx         # Loading animation with progress
│   ├── ErrorState.jsx           # Error display with retry
│   └── Navbar.jsx               # Navigation bar
├── hooks/
│   └── usePropertySearch.js     # Custom hook for search lifecycle
├── services/
│   ├── openrouter.js            # OpenRouter API integration
│   └── searchEngine.js          # Local search, filter & ranking
├── data/
│   └── properties.js            # 12 Gurgaon property dataset
├── App.jsx                      # Root application component
├── main.jsx                     # Entry point
└── index.css                    # Design system & global styles
```

---

## 📄 License

MIT

---

Built with ❤️ for 360 Ghar
