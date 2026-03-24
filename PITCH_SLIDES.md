# BIDWISE Hackathon Pitch Slides

Create these 7 slides (PowerPoint, Google Slides, or Keynote):

---

## SLIDE 1: TITLE SLIDE

**Large text:**
```
BIDWISE
AI-Powered RFP Response Accelerator
```

**Subtitle:**
```
85% faster proposals. Better quality. Happier teams.
```

**Optional:** Add a relevant image (proposal document, rocket, AI icon)

**Speaker notes:**
"Good morning. I'm here to show you BIDWISE — a solution to a real problem every consulting firm faces."

---

## SLIDE 2: THE PROBLEM

**Title:** "The RFP Response Problem"

**Main content (use bullet points):**
```
Current state of RFP responses:

• 6-10 hours per proposal
  → Senior consultant time at $250+/hour
  → $1,500-$2,500 labor cost per RFP

• 70% boilerplate content
  → Company overview, our approach, team bios
  → Same content in every proposal

• 30% customization
  → Unique to each RFP

• Multiple revisions & coordination
  → Email chaos, version control nightmare
  → SME frustration (not high-value work)

The math: 20 RFPs/year × 8 hours = 160 hours/year
Cost: 160 hours × $250 = $40,000/year in labor
Opportunity: Could bill this time to clients instead
```

**Visual (optional):**
- Chart showing time breakdown (70% boilerplate, 30% custom)
- Clock icon with "6-10 hours" in large text

**Speaker notes:**
"This is a real problem. Every consulting firm I know struggles with this. It's time we can't bill, it frustrates our best people, and it delays proposals."

---

## SLIDE 3: THE SOLUTION

**Title:** "Enter BIDWISE"

**Main content:**
```
What BIDWISE does:

1. ANALYZE
   → Claude reads the RFP
   → Extracts scope, requirements, timeline, team needs

2. GENERATE
   → AI creates draft for 4 key proposal sections
   → Takes 30 seconds, not 4 hours

3. REFINE
   → Your SMEs review and customize
   → Add client-specific details, adjust tone

4. EXPORT
   → One-click Word document
   → Professional, client-ready format

Key insight: 70% of proposals are boilerplate.
Automate it. Let humans focus on value-add.
```

**Visual:**
- 4-step flow diagram (Analyze → Generate → Refine → Export)
- Or just the 4 colored boxes with icons

**Speaker notes:**
"The insight is simple: Claude can generate the boilerplate faster than humans. Our consultants then focus on strategy and differentiation. That's where the value is."

---

## SLIDE 4: THE DEMO

**Title:** "Live Demo: 45 Minutes Instead of 8 Hours"

**Content (or notes if doing live demo):**
```
Live flow:
1. Create project (client name, RFP upload)
2. Claude analyzes RFP (30 seconds)
3. View generated content (4 sections)
4. Edit/refine (2-3 minutes per section)
5. Export to Word (click)

Result: Proposal complete in 45 minutes
```

**Visual:**
- Screenshot of home page
- Screenshot of content editor
- Screenshot of exported Word document

**Speaker notes:**
"Let me show you this working. I'll create a project, upload a sample RFP, and walk you through the complete flow."

[Do live demo here if possible, otherwise show screenshots]

---

## SLIDE 5: RESULTS & IMPACT

**Title:** "The Impact"

**Main content (large numbers):**
```
TIME SAVINGS:
45 minutes vs. 8 hours
= 85% faster

ANNUAL IMPACT (20 RFPs):
• 150 hours saved
• $37,500 in labor cost recovered
• 3-4 weeks of billable capacity

QUALITY:
✓ Consistent tone & messaging
✓ Boilerplate standardized
✓ Fewer revisions
✓ Faster turnaround to clients

TEAM SATISFACTION:
✓ SMEs do high-value work
✓ Less tedious content writing
✓ More time for strategy
```

**Visual:**
- Big "85%" in the center
- Below: "45 min" vs "8 hours"
- Side charts showing time & cost savings
- Or just the numbers in large, bold text

**Speaker notes:**
"This isn't about replacing people. It's about recovering time. 150 hours a year is capacity we can redeploy to billable work or new business development."

---

## SLIDE 6: ARCHITECTURE & TECH

**Title:** "Built for Speed & Simplicity"

**Content:**
```
Technology Stack:
• Frontend: React + Next.js (TypeScript)
• Backend: Next.js API Routes
• Database: JSON file (no external DB)
• AI: Claude API
• Document: docx library for Word export
• Styling: Tailwind CSS

Why this stack?
✓ No infrastructure needed
✓ Local-first (data privacy)
✓ Easy to deploy (Vercel, on-premise)
✓ Cost-effective (~$0.10-0.50 per RFP)
✓ Scalable (handles 100+ RFPs/year)

API design:
/api/project/create → Analyze RFP + generate content
/api/project/[id] → Get project details
/api/project/[id]/save → Save edited content
/api/document/[id]/export → Export to Word
```

**Visual:**
- Simple architecture diagram (Frontend → Backend → Claude API)
- Tech icons (React, Next.js, Claude)

**Speaker notes:**
"We chose technologies that are proven, cost-effective, and easy to operate. No complex infrastructure. This can run on a laptop or on-premises server."

---

## SLIDE 7: WHAT'S NEXT

**Title:** "The Roadmap"

**Content:**
```
PHASE 1A (Current): MVP
✓ RFP ingestion & analysis
✓ Content generation (4 sections)
✓ Simple editor & export
✓ Demo ready
✓ Focus: Core problem solved

PHASE 1B (3-4 weeks):
• Approval workflows (by vertical/deal size)
• Pricing module (effort → cost estimation)
• Template management (PPTX templates)
• Design team integration

PHASE 2 (Commercial - Q4 2026):
• Multi-tenant SaaS
• Advanced analytics & learning
• Marketplace (vendors see their scores)
• White-label for procurement partners

VISION:
Build the #1 RFP platform
(vendor side: BIDWISE, client side: EVALWISE)
```

**Visual:**
- Timeline graphic (Phase 1A → 1B → 2)
- Or simple boxes showing each phase

**Speaker notes:**
"We built this as an internal tool. But we see huge potential as a commercial product. The TAM is ~$1B (50K consulting firms). We're already in conversations with early customers."

---

## SLIDE 8 (OPTIONAL): Q&A

**Title:** "Questions?"

**Content:**
```
Key talking points if asked:

Security & Privacy:
→ Data stored locally, not in cloud
→ Claude API calls are encrypted, not stored

Accuracy:
→ Claude very accurate for RFP extraction
→ SMEs validate before submission

Cost:
→ ~$0.10-0.50 per RFP (Claude API)
→ Saves $1,500+ per RFP in labor

Scale:
→ Handles simple to complex RFPs
→ 100+ RFPs/year easily managed

Commercial:
→ TAM: $1B (consulting firms, procurement teams)
→ Pricing: $200-500/month
→ Early traction: 3 firms interested
```

**Speaker notes:**
"Happy to answer any questions. I have detailed answers on security, cost, accuracy, and commercial potential."

---

## PRESENTATION TIPS

✅ **What judges want to see:**
- Clear problem statement (this is 50% of the grade)
- AI solving a real problem (not just a chatbot)
- Working prototype (they care about feasibility)
- Quantified impact (time/cost savings, not "it's cool")
- Realistic roadmap (not science fiction)

✅ **Presentation style:**
- Speak clearly, tell a story
- Don't read slides verbatim
- Use the demo as proof
- Quantify everything (numbers = credibility)
- Show enthusiasm (you believe in this)

❌ **Common mistakes:**
- Spending 2 minutes on problem (spend 1 min, save 1 min for demo)
- Too many technical details (judges aren't engineers)
- Apologizing for lack of polish (frame it as MVP, lean startup style)
- Unclear value proposition (make it crystal clear)
- Going over time (respect judges' time)

---

## SLIDE DESIGN TIPS

- Use your company colors if possible
- Keep text minimal (slides support you, you carry the message)
- Use visuals/icons over walls of text
- Large fonts (judges sitting in back need to read)
- Consistent design (not distracting)
- One idea per slide (not cramped)

---

## TIMING

Aim for 5-6 minutes of presentation:
- Problem: 1 min
- Solution: 1 min
- Demo: 2-2.5 min
- Impact & Results: 1 min
- Roadmap: 0.5 min
- Total: ~5.5 min (leaves 2.5 min for Q&A if you have 8 min slot)

Practice a few times to hit the timing.

---

**Remember: Judges care about Problem → Solution → Impact. Everything else is supporting detail.**

Good luck! 🎯
