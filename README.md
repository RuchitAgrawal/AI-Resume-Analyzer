<div align="center">
  <br />
  <h1>🎯 AI Resume Analyzer</h1>
  <p><strong>Complete ATS-Powered Resume Analysis System</strong></p>
  <br />

  <div>
    <img alt="React" src="https://img.shields.io/badge/React-4c84f3?style=for-the-badge&logo=react&logoColor=white">
    <img alt="TypeScript" src="https://img.shields.io/badge/-TypeScript-black?style=for-the-badge&logoColor=white&logo=typescript&color=3178C6">
    <img alt="Tailwind CSS" src="https://img.shields.io/badge/-Tailwind-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white">
    <img alt="React Router" src="https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white">
  </div>
  <br />
  <p>
    <strong>Parse resumes • Extract skills • Match keywords • Calculate ATS scores • Generate AI feedback</strong>
  </p>
</div>

---

## 📋 Table of Contents

1. [✨ Introduction](#introduction)
2. [⚙️ Tech Stack](#tech-stack)
3. [🔋 Features](#features)
4. [🏗️ System Architecture](#architecture)
5. [🤸 Quick Start](#quick-start)
6. [📡 API Documentation](#api-documentation)
7. [💻 Usage Examples](#usage-examples)
8. [🎨 UI Components](#ui-components)
9. [🔧 Configuration](#configuration)
10. [📊 Performance](#performance)
11. [🚀 Deployment](#deployment)
12. [🤝 Contributing](#contributing)

---

## <a name="introduction">✨ Introduction</a>

**AI Resume Analyzer** is a comprehensive, production-ready system that analyzes resumes against job descriptions using advanced ATS (Applicant Tracking System) algorithms and optional LLM integration. Built with modern web technologies, it provides instant, actionable feedback to help job seekers optimize their resumes.

### What Makes This Special?

- **🚀 Complete Pipeline**: Upload → Parse → Match → Score → Feedback (all in one call)
- **🤖 LLM Integration**: OpenAI GPT-4, Google Gemini, or Anthropic Claude for semantic analysis
- **⚡ Lightning Fast**: <250ms processing without LLM, ~2-5s with LLM
- **🎯 Smart Matching**: 150+ predefined skills with intelligent keyword matching
- **📊 Detailed Scoring**: ATS score (0-100) with comprehensive breakdown
- **💡 Actionable Feedback**: Categorized suggestions (Critical/Important/Suggestion)
- **🎨 Beautiful UI**: Modern, responsive design with dark mode support
- **🔒 Privacy-First**: Memory-only processing, no data persistence

## <a name="tech-stack">⚙️ Tech Stack</a>

- **[React](https://react.dev/)** is a popular open‑source JavaScript library for building user interfaces using reusable components and a virtual DOM, enabling efficient, dynamic single-page and native apps.

- **[React Router v7](https://reactrouter.com/)** is the go‑to routing library for React apps, offering nested routes, data loaders/actions, error boundaries, code splitting, and SSR support—all with a smooth upgrade path from v6.

- **[Puter.com](https://jsm.dev/resumind-puter)** is an advanced, open-source internet operating system designed to be feature-rich, exceptionally fast, and highly extensible. Puter can be used as: A privacy-first personal cloud to keep all your files, apps, and games in one secure place, accessible from anywhere at any time.

- **[Puter.js](https://jsm.dev/resumind-puterjs)** is a tiny client‑side SDK that adds serverless auth, storage, database, and AI (GPT, Claude, DALL·E, OCR…) straight into your browser app—no backend needed and costs borne by users.

- **[Tailwind CSS](https://tailwindcss.com/)** is a utility-first CSS framework that allows developers to design custom user interfaces by applying low-level utility classes directly in HTML, streamlining the design process.

- **[TypeScript](https://www.typescriptlang.org/)** is a superset of JavaScript that adds static typing, providing better tooling, code quality, and error detection for developers, making it ideal for building large-scale applications.

- **[Vite](https://vite.dev/)** is a fast build tool and dev server using native ES modules for instant startup, hot‑module replacement, and Rollup‑powered production builds—perfect for modern web development.

- **[Zustand](https://github.com/pmndrs/zustand)** is a minimal, hook-based state management library for React. It lets you manage global state with zero boilerplate, no context providers, and excellent performance through selective state subscriptions.

## <a name="features">🔋 Features</a>

### 📄 Resume Parsing
- ✅ **PDF & DOCX Support** - Parse both PDF and DOCX resume files
- ✅ **Text Extraction** - Extract full plain text from documents
- ✅ **Field Detection** - Automatically detect name, email, phone, skills, education, work experience
- ✅ **Metadata Analysis** - Calculate word count, text statistics

### 🎯 Skill Extraction & Matching
- ✅ **150+ Predefined Skills** - Technical (programming, frameworks, databases, cloud) and soft skills
- ✅ **Smart Matching** - Exact and partial keyword matching with word boundary detection
- ✅ **N-gram Extraction** - Capture multi-word skills (e.g., "Machine Learning", "React Native")
- ✅ **Text Preprocessing** - Lowercase, tokenization, stopword removal
- ✅ **Match Analysis** - Identify matched vs missing keywords with percentage calculation

### 📊 ATS Scoring Algorithm
- ✅ **0-100 Score** - Formula-based scoring: (Matched/Total) × 100
- ✅ **Format Penalty** - Deduct points for poor formatting (0-20 points)
- ✅ **Section Completeness** - Bonus points for standard sections (0-10 points)
- ✅ **Detailed Breakdown** - Matched keywords, missing keywords, total keywords
- ✅ **Pass/Fail Determination** - Configurable threshold (default: 70%)

### 🤖 LLM Integration
- ✅ **Multi-Provider Support** - OpenAI GPT-4, Google Gemini, Anthropic Claude
- ✅ **Context-Rich Prompts** - Send resume, JD, keywords, ATS score for analysis
- ✅ **Structured Feedback** - Summary, suggestions, keyword improvements, formatting tips
- ✅ **Smart Fallback** - Works perfectly without LLM using static feedback
- ✅ **Error Handling** - Graceful degradation on API failures or timeouts

### 📡 API Endpoints
- ✅ **`/api/parse-resume`** - Parse PDF/DOCX files
- ✅ **`/api/ats-score`** - Calculate ATS score and feedback
- ✅ **`/api/generate-feedback`** - Generate LLM-powered feedback
- ✅ **`/api/full-analysis`** - Complete end-to-end pipeline in one call

### 🎨 UI/UX
- ✅ **Modern Design** - Clean, responsive interface built with Tailwind CSS
- ✅ **Dark Mode** - Full theme support
- ✅ **Interactive Elements** - Color-coded feedback, keyword badges, expandable sections
- ✅ **Real-time Results** - Instant feedback display
- ✅ **Loading States** - Smooth transitions and loading indicators
- ✅ **Error Handling** - User-friendly error messages

### 🔧 Developer Experience
- ✅ **TypeScript** - Full type safety across the entire codebase
- ✅ **Modular Architecture** - Clean separation of concerns
- ✅ **React Hooks** - Easy-to-use hooks for API consumption
- ✅ **Comprehensive Documentation** - Detailed guides and examples
- ✅ **Test Pages** - Built-in demo pages for testing (`/test-parser`, `/test-ats`)

## <a name="quick-start">🤸 Quick Start</a>

Follow these steps to set up the project locally on your machine.

**Prerequisites**

Make sure you have the following installed on your machine:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/en)
- [npm](https://www.npmjs.com/) (Node Package Manager)

**Cloning the Repository**

```bash
git clone https://github.com/your-username/ai-resume-analyzer.git
cd ai-resume-analyzer
```

**Installation**

Install the project dependencies:

```bash
npm install
```

Install additional dependencies for resume parsing:

```bash
npm install pdf-parse mammoth @types/pdf-parse
```

**Environment Variables (Optional - for LLM Integration)**

Create a `.env` file in the root directory:

```env
# LLM Configuration (optional - system works without it)
LLM_PROVIDER=openai          # Options: openai, gemini, anthropic
LLM_API_KEY=your_api_key_here
LLM_MODEL=gpt-4-turbo-preview
LLM_MAX_TOKENS=1500
LLM_TEMPERATURE=0.7
```

**Running the Project**

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to view the project.

**Test Pages**

- Resume Parser: [http://localhost:5173/test-parser](http://localhost:5173/test-parser)
- ATS Scorer: [http://localhost:5173/test-ats](http://localhost:5173/test-ats)

---

## <a name="architecture">🏗️ System Architecture</a>

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React)                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Upload Page  │  │ Test Parser  │  │  Test ATS    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Layer (React Router)                  │
│  ┌──────────────────┐  ┌──────────────────┐                │
│  │ /api/parse-resume│  │ /api/ats-score   │                │
│  └──────────────────┘  └──────────────────┘                │
│  ┌──────────────────┐  ┌──────────────────┐                │
│  │ /api/generate-   │  │ /api/full-       │                │
│  │     feedback     │  │    analysis      │                │
│  └──────────────────┘  └──────────────────┘                │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   Core Libraries (app/lib)                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │file-parsers  │  │skill-extractor│  │skill-matcher │      │
│  │(PDF/DOCX)    │  │(150+ skills)  │  │(matching)    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ats-scorer    │  │llm-service   │  │resume-parser │      │
│  │(algorithm)   │  │(OpenAI/etc)  │  │(fields)      │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              External Services (Optional)                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  OpenAI GPT  │  │Google Gemini │  │Anthropic     │      │
│  │     API      │  │     API      │  │Claude API    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

### Processing Pipeline

```
1. Upload Resume (PDF/DOCX)
   ↓
2. Parse File → Extract Text
   ↓
3. Extract Skills & Keywords
   ↓
4. Match with Job Description
   ↓
5. Calculate ATS Score
   ↓
6. Generate Feedback (LLM or Static)
   ↓
7. Display Results
```

---

## <a name="api-documentation">📡 API Documentation</a>

### 1. Parse Resume

**Endpoint:** `POST /api/parse-resume`

**Content-Type:** `multipart/form-data`

**Request:**
```javascript
const formData = new FormData();
formData.append('resume', file); // PDF or DOCX file
```

**Response:**
```json
{
  "status": "success",
  "text": "Full resume text...",
  "fields": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "skills": ["Python", "React", "AWS"],
    "education": [...],
    "workExperience": [...]
  },
  "fileType": "pdf",
  "stats": {
    "textLength": 2500,
    "wordCount": 450
  }
}
```

### 2. Calculate ATS Score

**Endpoint:** `POST /api/ats-score`

**Content-Type:** `application/json`

**Request:**
```json
{
  "resumeText": "Full resume text...",
  "jobDescription": "Job description text...",
  "resumeSkills": ["Python", "React"],
  "passThreshold": 70
}
```

**Response:**
```json
{
  "atsScore": 75,
  "atsPass": true,
  "passThreshold": 70,
  "scoreBreakdown": {
    "matchedKeywords": 8,
    "missingKeywords": 3,
    "totalKeywords": 11,
    "formatPenalty": 5,
    "sectionCompleteness": 8
  },
  "feedback": [
    {
      "category": "important",
      "message": "Missing 3 important keywords.",
      "action": "Consider adding: AWS, Docker, Kubernetes."
    }
  ],
  "skillMatch": {
    "matchedKeywords": ["Python", "React", "Node.js"],
    "missingKeywords": ["AWS", "Docker", "Kubernetes"],
    "matchPercentage": 73
  },
  "recommendations": [...]
}
```

### 3. Generate LLM Feedback

**Endpoint:** `POST /api/generate-feedback`

**Content-Type:** `application/json`

**Request:**
```json
{
  "resumeText": "...",
  "jobDescription": "...",
  "matchedKeywords": ["Python", "React"],
  "missingKeywords": ["AWS", "Docker"],
  "atsScore": 75
}
```

**Response:**
```json
{
  "feedback": {
    "summary": "Your resume demonstrates strong technical skills...",
    "suggestions": ["Add AWS certification...", "..."],
    "keywordImprovements": ["Include Docker in DevOps section..."],
    "formattingTips": ["Use consistent bullet points..."],
    "sectionEnhancements": ["Expand Skills section..."],
    "overallRecommendation": "With these improvements...",
    "estimatedImpact": "medium"
  },
  "provider": "openai",
  "model": "gpt-4-turbo-preview",
  "status": "success"
}
```

### 4. Full Analysis Pipeline ⭐

**Endpoint:** `POST /api/full-analysis`

**Content-Type:** `multipart/form-data`

**Request:**
```javascript
const formData = new FormData();
formData.append('resume', file);
formData.append('jobDescription', 'Job description text...');
formData.append('jobTitle', 'Software Engineer');
formData.append('useLLM', 'true'); // optional
```

**Response:** Combined results from all steps above

---

## <a name="usage-examples">💻 Usage Examples</a>

### Using React Hooks

```typescript
import { useResumeParser } from '~/lib/use-resume-parser';
import { useATSScorer } from '~/lib/use-ats-scorer';

function MyComponent() {
  const parser = useResumeParser();
  const scorer = useATSScorer();

  const handleAnalyze = async (file: File, jobDesc: string) => {
    // Step 1: Parse resume
    const parsed = await parser.parseResume(file);
    
    if (parsed) {
      // Step 2: Calculate ATS score
      const score = await scorer.calculateScore({
        resumeText: parsed.text,
        resumeSkills: parsed.fields.skills,
        jobDescription: jobDesc,
      });
      
      console.log('ATS Score:', score?.atsScore);
      console.log('Matched:', score?.skillMatch.matchedKeywords);
      console.log('Missing:', score?.skillMatch.missingKeywords);
    }
  };

  return (
    <div>
      {/* Your UI */}
    </div>
  );
}
```

### Using Full Analysis API

```typescript
async function analyzeResume(file: File, jobDescription: string) {
  const formData = new FormData();
  formData.append('resume', file);
  formData.append('jobDescription', jobDescription);
  formData.append('useLLM', 'true');

  const response = await fetch('/api/full-analysis', {
    method: 'POST',
    body: formData,
  });

  const result = await response.json();
  
  console.log('ATS Score:', result.atsScoring.atsScore);
  console.log('Matched Keywords:', result.skillMatching.matchedKeywords);
  console.log('LLM Feedback:', result.llmFeedback?.feedback);
  
  return result;
}
```

### cURL Examples

**Parse Resume:**
```bash
curl -X POST http://localhost:5173/api/parse-resume \
  -F "resume=@resume.pdf"
```

**Calculate ATS Score:**
```bash
curl -X POST http://localhost:5173/api/ats-score \
  -H "Content-Type: application/json" \
  -d '{
    "resumeText": "Software Engineer with Python, React...",
    "jobDescription": "Looking for Python, React, AWS..."
  }'
```

**Full Analysis:**
```bash
curl -X POST http://localhost:5173/api/full-analysis \
  -F "resume=@resume.pdf" \
  -F "jobDescription=Looking for Python, React, AWS..." \
  -F "useLLM=true"
```

---

## <a name="ui-components">🎨 UI Components</a>

### ResumeParserDemo

Located at `/test-parser`, this component demonstrates resume parsing:

- File upload interface
- Parsing progress indicator
- Extracted fields display
- Skills as badges
- Full text viewer
- Error handling

### ATSScorerDemo

Located at `/test-ats`, this component demonstrates ATS scoring:

- Side-by-side text input (resume + job description)
- Real-time scoring
- Color-coded results (green/yellow/red based on score)
- Keyword badges (matched in green, missing in red)
- Expandable feedback sections
- Recommendations list
- Score breakdown visualization

---

## <a name="configuration">🔧 Configuration</a>

### LLM Providers

**OpenAI:**
```env
LLM_PROVIDER=openai
LLM_API_KEY=sk-...
LLM_MODEL=gpt-4-turbo-preview
```

**Google Gemini:**
```env
LLM_PROVIDER=gemini
LLM_API_KEY=...
LLM_MODEL=gemini-pro
```

**Anthropic Claude:**
```env
LLM_PROVIDER=anthropic
LLM_API_KEY=...
LLM_MODEL=claude-3-sonnet-20240229
```

### Custom Skills

Add industry-specific skills:

```typescript
import { SkillExtractor } from '~/lib/skill-extractor';

const customSkills = ['Rust', 'Elixir', 'Blockchain', 'Web3'];
const extractor = new SkillExtractor(customSkills);
```

### ATS Threshold

Adjust the pass/fail threshold:

```typescript
import { ATSScorer } from '~/lib/ats-scorer';

const scorer = new ATSScorer(80); // 80% threshold instead of default 70%
```

---

## <a name="performance">📊 Performance</a>

| Operation | Time | Notes |
|-----------|------|-------|
| PDF Parsing | ~100ms | Typical 2-page resume |
| DOCX Parsing | ~50ms | Faster than PDF |
| Skill Extraction | ~50ms | 150+ skills checked |
| Keyword Matching | ~20ms | Smart comparison |
| ATS Scoring | ~10ms | Formula-based |
| **Total (without LLM)** | **~230ms** | Very fast |
| **LLM Feedback** | **2-5s** | Depends on provider |
| **Total (with LLM)** | **~2.5-5.5s** | Still acceptable |

### Optimization Tips

- Cache parsed resumes to avoid re-parsing
- Batch process multiple resumes
- Use LLM only when needed (fallback is fast)
- Monitor API usage for LLM costs

---

## <a name="deployment">🚀 Deployment</a>

### Deployment Checklist

- [ ] Install dependencies: `npm install pdf-parse mammoth`
- [ ] Configure environment variables (if using LLM)
- [ ] Test all endpoints locally
- [ ] Set up CORS if needed
- [ ] Configure rate limiting
- [ ] Set up monitoring/logging
- [ ] Test with real resumes
- [ ] Verify dark mode works
- [ ] Test mobile responsiveness
- [ ] Set up error tracking (Sentry, etc.)

### Environment Variables for Production

```env
NODE_ENV=production
LLM_PROVIDER=openai
LLM_API_KEY=your_production_key
LLM_MODEL=gpt-4-turbo-preview
LLM_MAX_TOKENS=1500
LLM_TEMPERATURE=0.7
```

---

## <a name="contributing">🤝 Contributing</a>

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Add tests for new features
- Update documentation
- Ensure all tests pass
- Follow existing code style

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- **pdf-parse** - PDF parsing library
- **mammoth** - DOCX parsing library
- **OpenAI, Google, Anthropic** - LLM providers
- **React Router** - Routing framework
- **Tailwind CSS** - Styling framework

---

## 📞 Support

For questions or issues:
- Open an issue on GitHub
- Check the test pages: `/test-parser`, `/test-ats`
- Review API documentation: GET any endpoint for docs

---

<div align="center">
  <p>Built with ❤️ for job seekers everywhere</p>
  <p><strong>⭐ Star this repo if you find it helpful!</strong></p>
</div>
