# BIDWISE Quick Start Guide

## Get Up & Running in 5 Minutes

### Step 1: Download Project (1 minute)

The complete BIDWISE project is in:
```
/home/claude/bidwise-hackathon-project/
```

**Option A: Download as ZIP**
- Go to the folder
- Compress to ZIP
- Download to your machine

**Option B: Copy via Git**
```bash
git clone <repo-url> bidwise-hackathon-project
cd bidwise-hackathon-project
```

### Step 2: Install Dependencies (2 minutes)

```bash
cd bidwise-hackathon-project
npm install
```

This installs:
- Next.js
- React
- TypeScript
- Tailwind CSS
- Anthropic SDK
- docx library
- And other dependencies

**If npm install is slow:** It's normal. First install can take 2-5 minutes.

### Step 3: Add API Key (1 minute)

Create `.env.local`:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-xxxxx
```

**Get API key:** https://console.anthropic.com/

### Step 4: Run Locally (1 minute)

```bash
npm run dev
```

You should see:
```
> bidwise-hackathon@0.1.0 dev
> next dev

  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
```

### Step 5: Open in Browser

Navigate to: **http://localhost:3000**

You should see the BIDWISE home page!

---

## Test the Demo

1. Click **"Start New RFP Response"**
2. On the form, click **"Use Demo RFP"**
3. This pre-loads:
   - Client: Acme Corporation
   - Vertical: Technology
   - Deadline: March 30, 2026
   - RFP: Complete sample RFP
4. Click **"Create Project & Analyze"**
5. Wait 30 seconds for Claude to analyze + generate
6. View the 4 generated proposal sections
7. Click **"Export to Word"** to download

**Total time:** ~2 minutes

---

## Project Structure at a Glance

```
bidwise-hackathon-project/
├── pages/                    # UI pages
│   ├── index.tsx            # Home page
│   ├── create-project.tsx   # New project form
│   ├── project/[id]/edit.tsx # Content editor
│   └── api/                 # API routes
│
├── lib/                      # Business logic
│   ├── claude.ts            # Claude API integration
│   └── storage.ts           # Data storage
│
├── public/                   # Static files
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── tailwind.config.js       # Tailwind CSS
├── README.md                # Full documentation
├── DEMO_SCRIPT.md           # What to say to judges
├── PITCH_SLIDES.md          # Slide deck outline
└── projects.json            # Project data (auto-created)
```

---

## Key Files Explained

### `lib/claude.ts`
- Calls Claude API for RFP analysis
- Generates content for 4 proposal sections
- **Uses:** `analyzeRFP()` and `generateContent()`

### `lib/storage.ts`
- Stores projects in JSON file
- Functions: `createProject()`, `getProject()`, `updateProject()`
- **Data location:** `projects.json` in root

### `pages/index.tsx`
- Home page with problem statement
- Link to create new project
- Marketing / positioning

### `pages/create-project.tsx`
- Form to create new RFP project
- Pre-loaded demo RFP (click "Use Demo RFP")
- Submits to API route

### `pages/project/[id]/edit.tsx`
- Tabbed content editor
- View/edit 4 proposal sections
- Export to Word button

### `pages/api/project/create.ts`
- **Main logic here**
- Creates project
- Calls Claude to analyze RFP
- Generates 4 content sections
- Saves to projects.json

### `pages/api/document/[id]/export.ts`
- Generates Word document (.docx)
- Pulls content from project
- Formats with headings, spacing
- Downloads to user

---

## Troubleshooting

### Problem: "npm: command not found"
**Solution:** 
- Install Node.js from https://nodejs.org/ (LTS version)
- Restart terminal after installation

### Problem: "ANTHROPIC_API_KEY is not set"
**Solution:**
- Check `.env.local` exists in project root
- Verify it has: `ANTHROPIC_API_KEY=sk-ant-xxxxx`
- Restart `npm run dev`
- Check console for error message

### Problem: "Module not found" error
**Solution:**
- Run `npm install` again
- Delete `node_modules` folder and reinstall:
  ```bash
  rm -rf node_modules
  npm install
  ```

### Problem: "Port 3000 already in use"
**Solution:**
- Use different port:
  ```bash
  npm run dev -- -p 3001
  ```
- Then visit http://localhost:3001

### Problem: "Claude API call is slow"
**Solution:**
- First call takes longer (model initialization)
- Subsequent calls are faster
- This is normal and expected
- Don't worry about demo performance

### Problem: "Export to Word fails"
**Solution:**
- Make sure `docx` is installed: `npm install docx`
- Check browser console for error
- Try again (may be temporary)

### Problem: "Can't find localhost:3000"
**Solution:**
- Make sure `npm run dev` is running
- Check terminal for error messages
- Try: http://127.0.0.1:3000 instead
- Clear browser cache (Ctrl+Shift+Delete)

---

## For Demo / Presentation

### Pre-Demo Checklist
- [ ] `npm run dev` is running
- [ ] http://localhost:3000 loads
- [ ] Demo RFP pre-loads (click "Use Demo RFP")
- [ ] API key is valid (test by creating a project)
- [ ] Word export works (test once)
- [ ] Have backup screenshots ready
- [ ] Know the demo script (read DEMO_SCRIPT.md)

### During Demo
- **Do:** Speak clearly, tell the story, show working product
- **Don't:** Apologize for simplicity, read slides, go off-topic
- **Timing:** 5 minutes max presentation

### Backup Plan
If live demo fails:
- Show screenshots from your test run
- Explain the flow verbally
- Show downloaded Word document
- Judges care about Problem > Solution > Impact, not polish

---

## Deployment

### Local (Development)
```bash
npm run dev
# Visit http://localhost:3000
```

### Production Build (Local Testing)
```bash
npm run build
npm start
# Then visit http://localhost:3000
```

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
# Follow prompts, connect to GitHub
```

### Deploy to Own Server
```bash
npm run build
# Copy `.next`, `node_modules`, `public`, `pages`, `lib` to server
# Set ANTHROPIC_API_KEY env var
# Run: npm start
```

---

## Testing Checklist

Before submission, test these flows:

- [ ] **Create Project**
  - [ ] Form loads
  - [ ] All fields required
  - [ ] "Use Demo RFP" button works
  - [ ] Submit creates project

- [ ] **RFP Analysis**
  - [ ] Claude analyzes RFP (30 sec)
  - [ ] Analysis results displayed
  - [ ] Content generated (4 sections)

- [ ] **Content Editor**
  - [ ] Tab switching works
  - [ ] Edit button activates editor
  - [ ] Text changes save
  - [ ] All 4 sections viewable

- [ ] **Export**
  - [ ] Export button downloads file
  - [ ] File opens in Word
  - [ ] Formatting looks good
  - [ ] All sections present

- [ ] **Browser Compatibility**
  - [ ] Works in Chrome ✓
  - [ ] Works in Firefox ✓
  - [ ] Works in Safari ✓
  - [ ] Works on mobile (optional)

---

## Performance Expectations

- **Page load:** 1-2 seconds
- **Project creation:** 30-45 seconds (Claude API calls)
- **Content editing:** Instant
- **Word export:** 5-10 seconds
- **Total demo flow:** 2-3 minutes

These are normal. Claude API latency is the bottleneck, not your code.

---

## FAQ

**Q: Can I customize the demo RFP?**
A: Yes! Edit `pages/create-project.tsx`, find `DEMO_RFP` constant, paste your own RFP text.

**Q: How do I change the AI prompts?**
A: Edit `lib/claude.ts`. The prompts are in `analyzeRFP()` and `generateContent()` functions.

**Q: Where's my data stored?**
A: Local `projects.json` file in project root. All data stays on your machine.

**Q: Can I reset all projects?**
A: Delete `projects.json` and it'll auto-create empty.

**Q: How do I deploy this to production?**
A: See "Deployment" section above. Vercel is easiest for serverless.

**Q: Can I add a database?**
A: Yes! Replace `lib/storage.ts` with your database code (PostgreSQL, MongoDB, etc.).

---

## Next Steps

1. **Install & test locally** (should take 5 minutes)
2. **Run the demo RFP flow** (1-2 minutes)
3. **Create your own RFP test** (5 minutes)
4. **Practice your pitch** (5 minutes)
5. **Submit before deadline** (March 24, 3 PM IST)

---

## Success!

Once you see the home page at http://localhost:3000, you're good to go!

Test the demo RFP flow, practice your pitch, and you're ready for submission.

**Questions?** Check README.md for detailed docs, or DEMO_SCRIPT.md for what to say.

**You've got this!** 🚀
