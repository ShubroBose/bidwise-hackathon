# BIDWISE Hackathon Submission Checklist

**Hackathon:** Agilisium Agentic Arena 2026  
**Track:** Sales & BD - RFP Response Accelerator  
**Deadline:** March 24, 2026, 3:00 PM IST  
**Project Name:** BIDWISE

---

## PRE-SUBMISSION (Before 3 PM IST)

### Code & Documentation
- [ ] All files created and tested locally
- [ ] `npm install` works without errors
- [ ] `npm run dev` launches successfully
- [ ] http://localhost:3000 loads correctly
- [ ] `.env.local` has valid ANTHROPIC_API_KEY
- [ ] `projects.json` auto-creates (or is pre-created)
- [ ] No API keys exposed in committed files
- [ ] `.gitignore` set up properly

### Functionality Testing
- [ ] Project creation form works
- [ ] "Use Demo RFP" button pre-loads data
- [ ] Form submission creates project
- [ ] Claude analyzes RFP (shows results)
- [ ] Content generates for all 4 sections
- [ ] Tabbed editor displays content
- [ ] Edit button works (can modify text)
- [ ] Save changes persists
- [ ] Export to Word downloads .docx file
- [ ] Word document opens correctly
- [ ] All sections present in Word doc

### Documentation
- [ ] README.md complete and clear
- [ ] QUICK_START.md instructions accurate
- [ ] DEMO_SCRIPT.md ready
- [ ] PITCH_SLIDES.md outlines 7 slides
- [ ] Code comments on complex logic

### Demo Readiness
- [ ] Demo RFP in form works perfectly
- [ ] Can run complete flow in <3 minutes
- [ ] Have backup screenshots ready
- [ ] Know what to say (practiced script)
- [ ] API key loaded and tested
- [ ] All features working

---

## SUBMISSION PACKAGE

### Code Repository

Choose one:

**Option A: GitHub**
- [ ] Project pushed to GitHub
- [ ] README visible on repo home
- [ ] `.env.local` NOT in repo (use .env.local.example)
- [ ] Repo is public (hackathon judges need access)
- [ ] Clone URL works
- [ ] Instructions clear

**Option B: Google Drive Zip**
- [ ] Entire project folder zipped
- [ ] ZIP file named: `BIDWISE_Hackathon.zip`
- [ ] Uploaded to Google Drive
- [ ] Share link provided (view access for anyone with link)
- [ ] ZIP extracts cleanly
- [ ] Instructions clear

**Option C: Both**
- [ ] GitHub repo + Google Drive backup
- [ ] Both links in submission

### Documentation Files (Minimum)
- [ ] README.md (how to run, problem/solution)
- [ ] QUICK_START.md (5-min setup guide)
- [ ] DEMO_SCRIPT.md (what to say)

### Presentation Materials
- [ ] 7-slide deck (PowerPoint, Google Slides, or PDF)
  - [ ] Slide 1: Title
  - [ ] Slide 2: Problem
  - [ ] Slide 3: Solution
  - [ ] Slide 4: Demo (live or screenshots)
  - [ ] Slide 5: Results/Impact
  - [ ] Slide 6: Architecture
  - [ ] Slide 7: Roadmap
- [ ] OR: Screenshots of complete flow (if slides not provided)

### Demo Evidence (Optional but Recommended)
- [ ] Screenshot 1: Home page
- [ ] Screenshot 2: Create project form with demo RFP
- [ ] Screenshot 3: RFP Analysis results
- [ ] Screenshot 4: Content editor with generated content
- [ ] Screenshot 5: All 4 tabs with content
- [ ] Screenshot 6: Word document download
- [ ] Screenshot 7: Opened Word file

---

## SUBMISSION FORMAT

### What Judges Need to See

**Absolute Minimum:**
```
✓ Working code (runs locally)
✓ README (how to run it)
✓ 5-minute presentation/demo
✓ Problem clearly stated
✓ Solution clearly shown
✓ Impact quantified (85% time savings)
```

**Ideal Submission:**
```
✓ Working code (GitHub or Drive)
✓ README + QUICK_START + DEMO_SCRIPT
✓ 7-slide deck
✓ Screenshots of complete flow
✓ Video demo (optional, <5 min)
✓ All of the above
```

### How to Submit

**Check your hackathon portal** for submission method. Typically:

**Option 1: Email**
- To: hackathon@agilisium.com (or specified email)
- Subject: "BIDWISE - Hackathon Submission"
- Attachments:
  - GitHub link (or Drive ZIP link)
  - Slide deck (PDF)
  - Screenshots (PDF or folder)

**Option 2: Web Portal**
- Log in to hackathon portal
- Click "Submit Hack"
- Fill out:
  - Project Name: BIDWISE
  - Category: Sales & BD / RFP Response Accelerator
  - Team: (your name)
  - GitHub link: (or Drive link)
  - Demo video: (optional link)
  - Slides: (upload PDF)
- Submit

**Option 3: Git + Slides**
- Push code to GitHub
- Upload slides to Drive
- Provide both links in submission

---

## SUBMISSION MESSAGE TEMPLATE

**For email or portal message:**

```
Project: BIDWISE - AI-Powered RFP Response Accelerator
Track: Sales & BD - RFP Response Accelerator
Category: Agentic AI for Business Operations

Problem:
RFP responses take 6-10 hours per proposal. 70% is boilerplate content 
that repeats across proposals. This is high-cost labor that could be 
better deployed to client work.

Solution:
BIDWISE uses Claude AI to analyze RFPs and generate draft proposal 
content in minutes. Team members then refine the content and export 
to Word. Complete flow: 45 minutes vs. 8 hours = 85% time savings.

Key Features:
✓ RFP ingestion & analysis with Claude
✓ AI-generated proposal content (4 sections)
✓ Tabbed content editor for team review
✓ One-click Word document export
✓ Demo RFP pre-loaded for testing

Impact:
- 45 minutes vs. 8 hours per RFP (85% faster)
- 150 hours saved annually (20 RFPs/year)
- $37,500+ in labor cost recovered
- Better content consistency and quality

Technology:
Next.js + React + TypeScript + Claude API + Tailwind CSS

Links:
- GitHub: [github-url]
- Demo: Run locally with 'npm install && npm run dev'
- Instructions: See README.md and QUICK_START.md

Ready to demo live or show screenshots.
```

---

## DAY-OF PREPARATION

### Morning of March 24 (Before Demo)

**1 hour before demo:**
- [ ] Test app locally one more time
- [ ] Test demo RFP flow end-to-end
- [ ] Verify internet connection (for Claude API)
- [ ] Have laptop plugged in (don't risk battery)
- [ ] Close other applications (for performance)
- [ ] Have slides loaded & ready
- [ ] Print or have on second screen: DEMO_SCRIPT.md
- [ ] Have backup: Screenshots if live demo fails
- [ ] Deep breath (you've got this)

**30 minutes before demo:**
- [ ] Start `npm run dev`
- [ ] Load http://localhost:3000
- [ ] Test one demo RFP flow (start to finish)
- [ ] Have Word export open to show
- [ ] Confirm audio/video if remote
- [ ] Run through script once (timing check)

---

## DEMO DAY CHECKLIST

### Right Before You Present
- [ ] Laptop connected to projector/screen
- [ ] Microphone working (if not in-person)
- [ ] Slides visible to judges
- [ ] Terminal/localhost ready to go
- [ ] .env.local loaded with API key
- [ ] Projects.json ready
- [ ] Backup screenshots available
- [ ] Calm and ready to speak

### During Demo (5 minutes)
- [ ] Speak clearly about problem (1 min)
- [ ] Explain solution (30 sec)
- [ ] Run live demo or show screenshots (2.5 min)
- [ ] Show results/impact (1 min)

### After Demo (Q&A)
- [ ] Answer questions honestly
- [ ] If unsure, say "great question, let me think about that"
- [ ] Have backup talking points memorized
- [ ] Stay enthusiastic about the problem & solution

---

## QUALITY CHECKLIST

Before submitting, verify:

### Code Quality
- [ ] No console errors when running
- [ ] No hardcoded passwords or keys (except in .env.local)
- [ ] File structure is clean & logical
- [ ] Code is readable (decent variable names)
- [ ] Comments on complex logic

### Functionality
- [ ] No broken links
- [ ] Forms validate input
- [ ] Error messages are clear
- [ ] Smooth user flow
- [ ] Export actually works

### Documentation
- [ ] README explains problem & solution clearly
- [ ] QUICK_START is actually 5 minutes
- [ ] DEMO_SCRIPT is word-for-word usable
- [ ] Instructions are accurate (tested)
- [ ] No typos or broken formatting

### Presentation
- [ ] Slides are readable (large fonts)
- [ ] Narrative is clear (judges understand problem)
- [ ] Demo shows working product
- [ ] Impact is quantified (not vague)
- [ ] Call-to-action clear

---

## SUCCESS CRITERIA

**Minimum to pass:**
- Working prototype (code runs)
- Problem clearly stated (why this matters)
- Solution clearly shown (demo or screenshots)
- AI actually doing work (Claude generating content)

**Likely to win:**
- All of above +
- Professional presentation (slides, demo script)
- Quantified impact (specific numbers: 85%, 150 hours, etc.)
- Realistic roadmap (Phase 1B, Phase 2)
- Judges believe it solves a real problem

**Nice to have:**
- Video walkthrough
- Multiple test cases
- Commercial strategy
- Early user interest

---

## FINAL CHECKLIST (1 hour before deadline)

- [ ] Code uploaded to GitHub or Drive
- [ ] All documentation files included
- [ ] Slide deck created and ready
- [ ] README is clear and complete
- [ ] QUICK_START tested (instructions actually work)
- [ ] Demo tested locally (end-to-end flow works)
- [ ] Screenshots captured (backup if live demo fails)
- [ ] Submission method confirmed (email, portal, etc.)
- [ ] Submission created (code + slides + docs all in one place)

---

## IF YOU'RE SHORT ON TIME

**Prioritize in this order:**

1. **Working code** (judges must see it runs)
2. **README** (how to set up & run)
3. **QUICK_START** (5-min setup guide)
4. **Slide deck** (7 slides minimum)
5. **Screenshots** (backup for live demo)
6. **DEMO_SCRIPT** (talking points)

If you only have 1 hour left:
- Skip fancy presentation design (content > design)
- Use Google Slides (faster than PowerPoint)
- Use screenshots (safer than live demo)
- Focus on problem statement (judges care about this 50%)

---

## AFTER SUBMISSION

**3 PM IST March 24:**
- [ ] Submission confirmed (check email/portal)
- [ ] Judges notified of any issues
- [ ] You're done!

**Wait for judges' feedback:**
- Demo may be live or recorded
- Q&A may be in a specific session
- Winners announced later (check timeline)

**Celebrate** 🎉

You built an AI product in 16 hours. That's incredible!

---

## IMPORTANT REMINDERS

✅ **Do:**
- Submit something (working > perfect)
- Focus on problem statement
- Quantify impact (numbers are credible)
- Tell a compelling story
- Practice your pitch
- Test locally before demo

❌ **Don't:**
- Overthink the design (it's intentionally simple)
- Apologize ("this is just a prototype" = good positioning)
- Get stuck on one feature (MVP is fine)
- Submit last minute (submit by 2:50 PM to be safe)
- Try to cram in new features day-of

---

**You've got this. Submit with confidence.** 🚀

**3 PM IST March 24, 2026 - BIDWISE Hackathon Submission**
