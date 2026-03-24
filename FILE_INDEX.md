# BIDWISE Complete File Index

**Project Location:** `/home/claude/bidwise-hackathon-project/`

---

## APPLICATION FILES (Code)

### Pages (User Interface)

| File | Purpose |
|------|---------|
| `pages/index.tsx` | Home page - shows problem, solution, results |
| `pages/_app.tsx` | Global CSS and app wrapper |
| `pages/create-project.tsx` | Create new RFP project form (demo RFP built-in) |
| `pages/project/[id]/edit.tsx` | Content editor - tabbed interface for 4 proposal sections |

### API Routes (Backend)

| File | Purpose |
|------|---------|
| `pages/api/project/create.ts` | Create project → Analyze RFP → Generate content (main logic) |
| `pages/api/project/[id].ts` | Get project details |
| `pages/api/project/[id]/save.ts` | Save edited content section |
| `pages/api/document/[id]/export.ts` | Export project to Word (.docx) |

### Libraries (Business Logic)

| File | Purpose |
|------|---------|
| `lib/claude.ts` | Claude API integration (analyze RFP, generate content) |
| `lib/storage.ts` | Project storage (JSON file-based) |

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies and scripts |
| `tsconfig.json` | TypeScript configuration |
| `next.config.js` | Next.js configuration |
| `tailwind.config.js` | Tailwind CSS configuration |
| `postcss.config.js` | PostCSS configuration |
| `.env.local.example` | Environment variables template |
| `.gitignore` | Git ignore patterns |

### Data Storage

| File | Purpose |
|------|---------|
| `projects.json` | Auto-created: stores all RFP projects locally |
| `public/uploads/` | Folder: stores uploaded RFP files |

---

## DOCUMENTATION FILES (For Judges & Submission)

### Getting Started

| File | Read First? | Purpose |
|------|-------------|---------|
| `README.md` | ✅ YES | Complete project documentation, problem/solution |
| `QUICK_START.md` | ✅ YES | 5-minute setup guide for judges |
| `DEMO_SCRIPT.md` | ✅ YES | Exact words to say (5-minute presentation) |

### Presentation & Submission

| File | Purpose |
|------|---------|
| `PITCH_SLIDES.md` | 7-slide outline with all talking points |
| `SUBMISSION_CHECKLIST.md` | Step-by-step submission checklist |

---

## QUICK FILE LOCATIONS

### To Edit Content

- **Landing Page:** `pages/index.tsx`
- **Project Form:** `pages/create-project.tsx`
- **Content Editor:** `pages/project/[id]/edit.tsx`

### To Edit AI Logic

- **RFP Analysis Prompt:** `lib/claude.ts` → `analyzeRFP()` function
- **Content Generation Prompts:** `lib/claude.ts` → `generateContent()` function

### To Edit Demo RFP

- **Demo RFP Text:** `pages/create-project.tsx` → `DEMO_RFP` constant (line ~16)

### To Add Features

- **New API Route:** Create file in `pages/api/`
- **New Page:** Create file in `pages/`
- **New Library:** Create file in `lib/`

---

## WHICH FILE TO READ WHEN

### I'm a Judge/Reviewer
1. Start: `README.md` (5 min read)
2. Then: `QUICK_START.md` (setup in 5 min)
3. Demo: Follow `DEMO_SCRIPT.md` (what to do)

### I'm a Developer Building This
1. Start: `QUICK_START.md` (setup)
2. Read: `lib/claude.ts` (understand AI integration)
3. Read: `pages/api/project/create.ts` (understand main flow)
4. Explore: `pages/project/[id]/edit.tsx` (understand UI)

### I'm Presenting This
1. Read: `DEMO_SCRIPT.md` (what to say, 5 min)
2. Use: `PITCH_SLIDES.md` (7-slide outline)
3. Test: `QUICK_START.md` (how to setup locally)

### I'm Submitting This
1. Check: `SUBMISSION_CHECKLIST.md` (step-by-step)
2. Have: All files from this list
3. Test: Demo RFP flow (2-3 min)
4. Submit: Code + docs + slides

---

## FILE MODIFICATION TIMES

Last Updated: March 23, 2026 (hackathon night)

All files ready for submission.

---

## TOTAL FILE COUNT

- **Code Files:** 13
- **Config Files:** 7
- **Documentation:** 6
- **Data:** 1 (projects.json - auto-created)
- **Total:** 27 files

---

## DOWNLOAD PACKAGE CONTENTS

When you download `/home/claude/bidwise-hackathon-project/`, you get:

```
bidwise-hackathon-project/
├── pages/
│   ├── _app.tsx
│   ├── index.tsx
│   ├── create-project.tsx
│   ├── project/[id]/
│   │   └── edit.tsx
│   └── api/
│       ├── project/
│       │   ├── create.ts
│       │   ├── [id].ts
│       │   └── [id]/
│       │       └── save.ts
│       └── document/
│           └── [id]/
│               └── export.ts
├── lib/
│   ├── claude.ts
│   └── storage.ts
├── public/
│   └── uploads/
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env.local.example
├── .gitignore
├── README.md
├── QUICK_START.md
├── DEMO_SCRIPT.md
├── PITCH_SLIDES.md
└── SUBMISSION_CHECKLIST.md
```

---

## FILE DEPENDENCIES

```
User visits http://localhost:3000
    ↓
pages/index.tsx (home page)
    ↓
Click "Start New RFP Response"
    ↓
pages/create-project.tsx (form)
    ↓
Form submits to POST /api/project/create
    ↓
pages/api/project/create.ts
    → Calls lib/claude.ts (analyzeRFP)
    → Calls lib/claude.ts (generateContent × 4)
    → Calls lib/storage.ts (createProject, updateProject)
    ↓
User redirected to /project/[id]/edit
    ↓
pages/project/[id]/edit.tsx (content editor)
    → Fetches GET /api/project/[id]
    → Displays 4 tabs with content
    ↓
User clicks "Edit", makes changes
    ↓
POST /api/project/[id]/save
    ↓
Content updates in memory + projects.json
    ↓
User clicks "Export to Word"
    ↓
GET /api/document/[id]/export
    → Calls docx library
    → Generates .docx file
    → User downloads
    ↓
Success!
```

---

## WHAT'S ACTUALLY RUNNING

When you do `npm run dev`:

1. **Next.js dev server** starts on http://localhost:3000
2. **Hot reload** enabled (changes auto-refresh)
3. **TypeScript** auto-compiles
4. **Tailwind CSS** auto-processes
5. **Ready for API calls** to Claude

---

## FILE SIZES (Approximate)

| File | Size |
|------|------|
| `pages/index.tsx` | 5 KB |
| `pages/create-project.tsx` | 8 KB |
| `pages/project/[id]/edit.tsx` | 7 KB |
| `lib/claude.ts` | 4 KB |
| `lib/storage.ts` | 5 KB |
| `README.md` | 15 KB |
| `DEMO_SCRIPT.md` | 10 KB |
| **Total (unpacked)** | ~150 KB |

node_modules/ will be ~300-500 MB (normal for npm projects)

---

## BACKUP FILES

None needed - this is the complete set. All files are essential.

---

## SENSITIVE FILES

**⚠️ Important:**
- `.env.local` - Contains API key (NEVER commit to Git)
- `projects.json` - Contains project data (auto-created, safe)
- `.gitignore` - Prevents .env.local from being committed

---

## FILE GENERATION

The only file that's auto-created:
- `projects.json` - Created when you first create a project

All other files are pre-created and ready to use.

---

## NEXT STEP

1. Download entire folder: `/home/claude/bidwise-hackathon-project/`
2. Run: `npm install && npm run dev`
3. Visit: `http://localhost:3000`
4. Test: Click "Use Demo RFP" → Complete flow
5. Done! (Now create slides + submit)

---

## SUPPORT

Each documentation file has:
- **README.md:** Problem, solution, how to run
- **QUICK_START.md:** 5-minute setup with troubleshooting
- **DEMO_SCRIPT.md:** Exactly what to say (word-for-word)
- **PITCH_SLIDES.md:** 7-slide outline with talking points
- **SUBMISSION_CHECKLIST.md:** Step-by-step to submit

If stuck: Check the appropriate docs file first.

---

**All files ready. You're good to go!** 🚀
