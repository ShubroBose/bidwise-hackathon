# BIDWISE Hackathon Demo Script

**Duration:** 5 minutes  
**Audience:** Hackathon judges  
**Goal:** Show working prototype, demonstrate problem/solution, quantify impact

---

## OPENING (30 seconds)

"Good morning! Thank you for having me. I want to show you **BIDWISE** — an AI-powered accelerator that transforms how consulting firms create RFP responses.

If you're familiar with the consulting business, you know RFP responses are critical but incredibly time-consuming. Let me show you how we're fixing that."

---

## PROBLEM STATEMENT (1 minute)

**[Show slide or speak clearly]**

"Here's the current state:

**The Pain:**
- Our firm responds to 20+ RFPs every year
- Each response takes **6-10 hours** of senior consultant time
- 70% of that is boilerplate — company info, our approach, team bios
- 30% is customization — RFP-specific details
- Multiple revisions via email, version control nightmare
- Cost: At $250/hour loaded, that's $1,500-$2,500 per RFP just in labor

**Why It Matters:**
- Time we can't bill to clients
- Consultant frustration (not high-value work)
- Inconsistent quality
- Late submissions due to coordination chaos

This is a real problem every consulting firm faces."

---

## SOLUTION (30 seconds)

"Enter **BIDWISE** — an AI-assisted RFP response generator.

The key insight: 70% of RFP responses are boilerplate. We can automate that. Claude AI analyzes the RFP, generates draft content, and your team refines it.

**Result:** 45 minutes instead of 8 hours. 85% faster."

---

## LIVE DEMO (2.5 minutes)

**[Open browser, navigate to http://localhost:3000]**

### **Step 1: Home Page (15 seconds)**
"Here's the BIDWISE interface. Clean, simple, focused.

[Click: "Start New RFP Response"]"

### **Step 2: Project Creation (30 seconds)**
"We're creating a new RFP project. I'll fill in:
- Client name: Acme Corporation
- Vertical: Technology
- Deadline: March 30

And I have a sample RFP here...

[Click: "Use Demo RFP"] 

This pre-loads a realistic RFP — cloud migration, 200GB data, 50+ applications. Exactly what we respond to regularly."

[Scroll down to show the RFP content]

"Now we create the project. Claude will:
1. Analyze the RFP
2. Extract requirements, scope, timeline, team needs
3. Generate 4 proposal sections

[Click: "Create Project & Analyze"]"

### **Step 3: Waiting for AI (30 seconds)**
"While Claude is working, let me explain what's happening:

- Claude reads the entire RFP (which is 300+ words)
- Extracts key information: scope, requirements, timeline, team needs
- Generates 4 proposal sections:
  1. Executive Summary
  2. Technical Approach  
  3. Team & Resources
  4. Pricing & Timeline

This takes about 30 seconds with Claude's API. In the manual process, this alone would take 4-5 hours."

[Wait for page to load]

### **Step 4: RFP Analysis Results (30 seconds)**
"Perfect! Here's what Claude extracted from the RFP:

[Show RFP Analysis section]

- **Scope:** Cloud migration, multi-region, 50+ apps
- **Requirements:** AWS certified, SOC2, on-shore team, 6-month timeline
- **Team needs:** Architect, engineers, project manager
- **Success metrics:** 99.9% uptime, zero data loss

This immediately tells our team what we're dealing with. Next, let's see the generated content."

### **Step 5: Generated Content (30 seconds)**
"Claude has generated 4 proposal sections. Let me show them:

[Click Tab 1: Executive Summary]

See? A complete, professional executive summary. 150+ words, client-focused, compelling. 

[Click Tab 2: Technical Approach]

Technical Approach — describes our phased methodology, risk mitigation, specific to cloud migration.

[Click Tab 3: Team]

Team section — who will work on it, their experience, why they're qualified.

[Click Tab 4: Pricing]

Pricing & Timeline — estimated duration, investment range, key milestones.

**All generated in 30 seconds. In the manual process, this is 4-5 hours of SME time.**"

### **Step 6: Team Refinement (30 seconds)**
"Of course, it's not perfect. Let me show you the refinement process.

[Click: Edit Section]

[Show editor with AI-generated text]

A senior consultant would:
- Review Claude's output
- Adjust tone, add specific client context
- Maybe highlight our unique differentiators
- Finalize the section

[Make a small edit - e.g., add a sentence about security]

[Click: Save Changes]

Done. Content updated. This is where your domain experts add value, not where they start from scratch."

### **Step 7: Export to Word (30 seconds)**
"Once all sections are reviewed and approved, we export.

[Click: Export to Word]

[Download starts]

This generates a professional Word document with:
- RFP Analysis (for reference)
- Executive Summary
- Technical Approach
- Team & Resources
- Pricing & Timeline
- Proper formatting, headings, spacing

Your design team can further polish it in PowerPoint if needed. But the content is done. Ready to send to the client."

[Show downloaded file in file explorer]

"That's the complete flow. From RFP upload to Word document in **45 minutes total.**"

---

## IMPACT (1 minute)

**[Show metrics slide or speak clearly]**

"Let's talk impact:

**Time Savings:**
- Manual: 8 hours per RFP
- With BIDWISE: 45 minutes
- **Savings: 7.5 hours per RFP = 85% reduction**

**Annual Impact (20 RFPs/year):**
- Time saved: 150 hours
- Cost saved: ~$37,500 (at $250/hr)
- Consultant capacity recovered: 3-4 weeks of fully billed time

**Quality Benefits:**
- Consistent tone across proposals
- Boilerplate standardized
- Less back-and-forth
- Faster turnaround to clients

**Competitive Advantage:**
- Faster responses (we reply before competitors)
- Better quality (Claude-assisted content)
- Team satisfaction (SMEs do value-add work, not repetition)
- Scaling (respond to more RFPs)"

---

## NEXT STEPS (30 seconds)

"We built this as an internal tool — and it's already transforming how our team works.

Future phases:
- **Phase 1B:** Approval workflows, pricing calculations, template management
- **Phase 2:** Expand to PPTX generation, design integration
- **Beyond:** Could be a commercial SaaS for other consulting firms

The core insight is: **AI is best when it replaces the boilerplate, not the expertise.** Our consultants focus on strategy and client value. Claude handles the repetitive content."

---

## CLOSING (30 seconds)

"This is BIDWISE — 85% faster RFP responses, better quality, happier teams.

Happy to answer any questions!"

---

## Q&A LIKELY QUESTIONS & ANSWERS

**Q: How accurate is Claude's analysis?**
A: Very accurate for RFP extraction — it's reading structured requirements documents. We validate with SMEs before submission.

**Q: What about sensitive client information?**
A: All data is stored locally in a JSON file. No data goes to external servers except Claude API calls (which Claude uses for inference but doesn't store).

**Q: Can this handle complex RFPs?**
A: Yes. Claude can read 100k+ tokens. Complex RFPs are easier to parse because they're structured. Edge case: Very informal RFPs need more SME refinement.

**Q: How much does this cost to run?**
A: Claude API calls cost ~$0.10-0.50 per RFP analysis + generation. Negligible compared to labor savings.

**Q: Could this replace RFP writers?**
A: No. It replaces the boilerplate grind, not the expertise. Our best writers spend their time on strategy and differentiation, not typing the 100th "our approach is phased" paragraph.

**Q: How do you handle client-specific tone/style?**
A: Claude uses company boilerplate in the prompt + RFP context. For client-specific style, SMEs refine. Could add "tone guides" in Phase 1B.

**Q: What if Claude generates bad content?**
A: It happens ~5% of the time. SMEs review and refine. The 30-second generation cost is so low that even with refinement, we're still 50%+ faster.

**Q: Commercialization potential?**
A: TAM is ~$1B (50K consulting firms × $300-500/month). Already in conversations with 3 firms about early access.

---

## DEMO TIPS

✅ **Do:**
- Pre-load demo RFP so you don't fumble with text
- Have .env.local ready with API key
- Test locally before demo
- Speak clearly about the problem first (judges care about this)
- Show the Word export working
- Time yourself to 5 minutes
- Have backup screenshots if live demo fails

❌ **Don't:**
- Spend time on UI polish (it's intentionally simple)
- Go deep into technical details unless asked
- Say "this is just a prototype" (frame it as MVP)
- Apologize for anything
- Read slides verbatim (tell a story)
- Go over 5 minutes (judges hate that)

---

## BACKUP PLAN

If live demo fails:
1. Show screenshots of completed flow
2. Show downloaded Word document
3. Explain the steps (same talking points)
4. Still quantify impact (85% time savings)

Judges care about: Problem + Solution + Impact. Technology details are secondary.

---

**You've got this! Tell the story well.** 🎯
