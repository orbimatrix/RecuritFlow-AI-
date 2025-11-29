# RecruitFlow AI

RecruitFlow AI is an intelligent recruitment automation platform designed for Small and Medium-sized Enterprises (SMEs). It leverages **Google's Gemini models** and **Robotic Process Automation (RPA)** principles to streamline the entire hiring funnel—from candidate screening and ranking to market research and automated engagement.

## 🚀 Key Features

### 🧠 AI Candidate Ranking
- **Model**: `gemini-3-pro-preview`
- **Capability**: Deep reasoning with high thinking budget (32k tokens).
- **Function**: Analyzes resumes against detailed job descriptions to provide a Match Score (0-100), detailed reasoning, key strengths, and potential weaknesses.
- **Output**: Structured JSON response.

### ⚡ RPA Workflow Builder
- **Interface**: Visual drag-and-drop canvas.
- **Function**: Allows HR teams to design custom automation pipelines (e.g., Trigger -> CV Parse -> Logic Condition -> Email Action).
- **Goal**: Automate repetitive administrative tasks.

### 🌍 Market Intelligence
- **Model**: `gemini-2.5-flash`
- **Tool**: Google Search Grounding.
- **Function**: Fetches real-time, up-to-date information on salary benchmarks, competitor hiring trends, and talent pool availability.
- **Transparency**: Provides direct links to source websites.

### 💬 HR Assistant Chatbot
- **Model**: `gemini-flash-lite-latest`
- **Capability**: Low-latency, high-speed responses.
- **Function**: Simulates candidate engagement or internal HR Q&A to handle routine inquiries instantly.

## 🛠️ Tech Stack

- **Frontend Framework**: React 19 (TypeScript)
- **Styling**: Tailwind CSS
- **AI Integration**: Google GenAI SDK (`@google/genai`)
- **Icons**: Lucide React
- **Data Visualization**: Recharts
- **Build**: Vite / ESBuild (implied by environment)

## 📂 Project Structure

### Core Application
- **`App.tsx`**: Main router handling authentication state and view switching.
- **`services/geminiService.ts`**: Central service handling all API calls to Google Gemini, including specific configurations for Thinking, Search, and Flash Lite.

### Components
- **`CandidateRanker.tsx`**: The core AI analysis tool. Includes state management for candidate status (New, Interview, Rejected).
- **`WorkflowBuilder.tsx`**: Interactive UI for building automation flows.
- **`MarketResearch.tsx`**: Interface for querying live market data.
- **`ChatSimulator.tsx`**: Demonstration of the fast, low-latency chatbot.
- **`Dashboard.tsx`**: Analytics dashboard showing applicant velocity and funnel metrics.

### Public Pages
- **`LandingPage.tsx`**: Conversion-focused home page.
- **`Auth.tsx`**: Unified Login and Signup interface.
- **`FeaturesPage.tsx`, `PricingPage.tsx`, `BlogPage.tsx`, `ContactPage.tsx`**: Complete marketing site structure.

## 🔑 AI Configuration Details

The application uses a tiered model strategy for optimal performance and cost:

1.  **Complex Reasoning (Ranking)**: Uses `gemini-3-pro-preview` with `thinkingConfig`. This model "thinks" before answering to ensure high-quality, nuanced candidate evaluations.
2.  **Real-Time Data (Research)**: Uses `gemini-2.5-flash` with `tools: [{ googleSearch: {} }]`. This connects the model to the live web.
3.  **Speed (Chat)**: Uses `gemini-flash-lite-latest`. This is optimized for sub-second latency in conversational interfaces.

## 📝 Usage

1.  **Authentication**: Start at the Landing Page. Click "Get Started" to access the mock Signup/Login flow. (Data is persisted in `localStorage`).
2.  **Dashboard**: Upon login, you are greeted with the hiring dashboard.
3.  **Ranking**: Navigate to "Smart Ranking" via the sidebar. Use "Load Sample Data" to populate fields, then click "Analyze Candidate Fit" to trigger the Gemini 3 Pro model.
4.  **Market Intel**: Go to "Market Intel" to query real-world salary data.
5.  **Logout**: Click the user profile icon in the top right to sign out.
