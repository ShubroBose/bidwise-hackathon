# BIDWISE - AI-Powered RFP Response Accelerator

**Agilisium Agentic Arena Hackathon 2026**  
**Sales & BD Track: RFP Response Accelerator**

## The Problem

Creating RFP responses is a significant pain point for consulting firms:

- **Time Intensive:** 6-10 hours per RFP response
- **Boilerplate Heavy:** 70% of content is standard company information
- **Inconsistent Quality:** Manual process leads to variable quality
- **Coordination Nightmare:** Multiple revisions via email, version control issues
- **Expensive:** Ties up senior people for extended periods

## The Solution

**BIDWISE** uses Claude AI to generate compelling RFP proposal drafts in minutes, which your team then refines and exports.

### Key Features

✅ **RFP Analysis** - Claude intelligently reads and extracts key requirements from RFP documents  
✅ **AI Content Generation** - Generates 4 key proposal sections in minutes  
✅ **Team Collaboration** - Simple tabbed interface for SMEs to review and refine content  
✅ **One-Click Export** - Generate professional Word documents ready for submission  

## Results

- **85% faster** - 45 minutes vs. 8 hours per RFP
- **150 hours saved annually** - 20 RFPs × 7.5 hours
- **Better quality** - Consistent, professional, client-ready content
- **Reduced coordination** - Single platform replaces email chains

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Anthropic API key ([get yours free here](https://console.anthropic.com/))

### Installation

```bash
# Clone or download this project
cd bidwise-hackathon-project

# Install dependencies
npm install

# Create .env.local with your API key
cp .env.local.example .env.local
# Then edit .env.local and add your ANTHROPIC_API_KEY
```

### Running Locally

```bash
# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Using the Demo

1. Go to http://localhost:3000
2. Click "Start New RFP Response"
3. On the form, click **"Use Demo RFP"** to pre-load sample data
4. Click "Create Project & Analyze"
5. Wait for Claude to analyze the RFP and generate content
6. Review and edit the 4 generated sections
7. Click "Export to Word" to download the proposal

## Project Structure

```
bidwise-hackathon-project/
├── pages/
│   ├── index.tsx                 # Home page
│   ├── create-project.tsx        # Project creation form
│   ├── project/[id]/edit.tsx     # Content editor
│   └── api/
│       ├── project/create.ts     # Create & analyze
│       ├── project/[id].ts       # Get project
│       ├── project/[id]/save.ts  # Save edited content
│       └── document/[id]/export.ts # Export to Word
├── lib/
│   ├── claude.ts                 # Claude API client
│   └── storage.ts                # Project storage
├── public/
├── .env.local.example            # Environment template
└── projects.json                 # Project data storage
```

## How It Works

### Step 1: Create Project
- Enter client name, industry vertical, deadline
- Paste or upload RFP document

### Step 2: AI Analysis
- Claude parses the RFP
- Extracts scope, requirements, timeline, team needs, success metrics
- Results displayed as context for content generation

### Step 3: Content Generation
Claude generates 4 proposal sections:
- **Executive Summary** - Why you're the right partner
- **Technical Approach** - How you'll solve the problem
- **Team & Resources** - Who will deliver it
- **Pricing & Timeline** - Cost and schedule

### Step 4: Team Review & Refine
- View each section in a clean tabbed interface
- Edit inline to customize for specific client
- Save changes to the project

### Step 5: Export to Word
- Click "Export to Word"
- Download fully formatted `.docx` file
- Further customize in Microsoft Word if needed
- Submit to client

## Technology Stack

- **Frontend:** React with Next.js (TypeScript)
- **Backend:** Next.js API Routes
- **Database:** JSON file storage (no external DB needed)
- **AI:** Claude API (claude-opus-4-20250514)
- **Word Generation:** docx library
- **Styling:** Tailwind CSS

## API Endpoints

- `POST /api/project/create` - Create project and analyze RFP
- `GET /api/project/[id]` - Get project details
- `POST /api/project/[id]/save` - Save edited content
- `GET /api/document/[id]/export` - Export to Word

## Demo Data

A complete demo RFP is built into the form:
- Client: Acme Corporation
- Scope: Cloud infrastructure migration
- Vertical: Technology

Click "Use Demo RFP" when creating a new project to test immediately.

## Deployment

### Local Machine
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Deploy to Vercel (Recommended)
```bash
npx vercel
```

## Hackathon Submission

### What's Included
- ✅ Working prototype (core features)
- ✅ Clean, intuitive UI
- ✅ Functional AI integration
- ✅ Complete demo flow
- ✅ Export to Word
- ✅ Demo RFP pre-loaded

### To Run the Demo
1. Install & start: `npm install && npm run dev`
2. Open http://localhost:3000
3. Click "Start New RFP Response"
4. Click "Use Demo RFP"
5. Click "Create Project & Analyze"
6. Watch Claude analyze RFP and generate content
7. Review the 4 proposal sections
8. Click "Export to Word" to download

### Time Savings Calculation
- **Manual process:** 8 hours (RFP reading, content writing, coordination, refinement)
- **With BIDWISE:** 45 minutes (Claude analysis + team review + export)
- **Time saved:** 7.5 hours per RFP = 85% reduction
- **Annual impact:** 20 RFPs × 7.5 hours = 150 hours saved

## Future Enhancements

### Phase 1B
- Approval workflows (routing by vertical/deal size)
- Pricing calculations (effort estimation, margin analysis)
- Template management (design team uploading templates)
- PPTX auto-population (pre-designed PowerPoint templates)

### Phase 2 (Commercial)
- Multi-tenant SaaS version
- Advanced analytics & learning
- Integration with CRM/ERP systems
- White-label for procurement platforms

## Troubleshooting

### "ANTHROPIC_API_KEY is not set"
- Make sure .env.local exists
- Check that ANTHROPIC_API_KEY=sk-ant-... is in the file
- Restart `npm run dev`

### "Claude content generation is slow"
- First request always takes longer (model warmup)
- Subsequent requests are faster
- Check your API key quota hasn't been exceeded

### "Export to Word fails"
- Make sure `docx` is installed: `npm install docx`
- Check browser console for error details
- Try again - may be a temporary issue

### "Project not found"
- Refresh the page
- Make sure URL has correct project ID
- Check that projects.json wasn't deleted

## Support

For hackathon questions or issues:
1. Check the demo RFP works (use "Use Demo RFP" button)
2. Check `.env.local` has correct API key
3. Check `npm install` completed successfully
4. Check browser console for JavaScript errors

## License

MIT License - built for Agilisium Agentic Arena Hackathon 2026

---

**Built with ❤️ for the Agilisium Agentic Arena Hackathon**  
**Problem:** RFP responses take 6-10 hours  
**Solution:** BIDWISE accelerates them to 45 minutes with AI  
**Impact:** 85% time savings, better quality, happier teams
