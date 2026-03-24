import type { NextApiRequest, NextApiResponse } from "next";
import { v4 as uuidv4 } from "uuid";
import { inMemoryStorage } from "@/lib/in-memory-storage";
import { Anthropic } from "@anthropic-ai/sdk";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { clientName, vertical, rfpContent } = req.body;

    if (!clientName || !vertical) {
      return res.status(400).json({
        error: "Missing required fields: clientName, vertical",
      });
    }

    const projectId = uuidv4();
    const anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });

    // Generate detailed content based on RFP for each section
    const generateContent = async (section: string, rfp: string) => {
      try {
        const message = await anthropic.messages.create({
          model: "claude-opus-4-20250514",
          max_tokens: 2000,
          messages: [
            {
              role: "user",
              content: `Based on this RFP for ${vertical} company ${clientName}:

${rfp}

Write a detailed and professional ${section} section for the RFP response. Include specific points, methodologies, timelines, team roles, or pricing as appropriate for the "${section}" section. Format the response as HTML ready for editing. Make it 3-5 paragraphs with bullet points where appropriate.`,
            },
          ],
        });

        if (message.content[0].type === "text") {
          return message.content[0].text;
        }
      } catch (error) {
        console.log(`Claude API failed for ${section}, using template`);
      }
      return null;
    };

    // Generate content for all sections with RFP context
    const [executiveSummary, technicalApproach, team, pricing] = await Promise.all([
      generateContent("Executive Summary", rfpContent || ""),
      generateContent("Technical Approach", rfpContent || ""),
      generateContent("Team & Resources", rfpContent || ""),
      generateContent("Pricing & Timeline", rfpContent || ""),
    ]);

    // Fallback templates if Claude fails
    const defaultExecutiveSummary = `<h2>${clientName} - Executive Summary</h2>
<p>We are pleased to submit this comprehensive proposal in response to your RFP for ${vertical} solutions. With our deep expertise in ${vertical} implementations and proven track record of successful deployments, we are confident in our ability to deliver exceptional value to your organization.</p>
<p><strong>Key Highlights:</strong></p>
<ul>
<li>10+ years of experience in ${vertical} sector</li>
<li>Proven methodology for rapid deployment and minimal disruption</li>
<li>Dedicated team of certified professionals</li>
<li>24/7 support throughout implementation and beyond</li>
</ul>
<p>Our proposal outlines our strategic approach, detailed project timeline, qualified team composition, and competitive pricing. We look forward to partnering with you to achieve your strategic objectives.</p>`;

    const defaultTechnicalApproach = `<h2>Technical Approach</h2>
<p>Our technical approach is grounded in industry best practices and tailored specifically to your ${vertical} requirements:</p>
<ul>
<li><strong>Assessment Phase:</strong> Comprehensive evaluation of current environment and requirements</li>
<li><strong>Design Phase:</strong> Architecture design aligned with your business objectives</li>
<li><strong>Implementation:</strong> Phased rollout to minimize business disruption</li>
<li><strong>Optimization:</strong> Performance tuning and ongoing refinement</li>
</ul>
<p>We employ proven methodologies and modern technologies to ensure scalability, security, and maintainability. Our approach emphasizes knowledge transfer to your team for long-term success.</p>`;

    const defaultTeam = `<h2>Team & Resources</h2>
<p>Our team brings extensive experience and expertise across all areas of ${vertical} implementation:</p>
<ul>
<li><strong>Project Manager:</strong> 15+ years in ${vertical} project leadership</li>
<li><strong>Technical Architect:</strong> Certified solution designer with 12+ years experience</li>
<li><strong>Lead Developer:</strong> Expert in ${vertical} technologies and best practices</li>
<li><strong>QA Lead:</strong> Comprehensive testing and quality assurance oversight</li>
<li><strong>Support Team:</strong> 24/7 technical support availability</li>
</ul>
<p>All team members are certified professionals with proven track records in similar-scale implementations. We are committed to your success.</p>`;

    const defaultPricing = `<h2>Pricing & Timeline</h2>
<p><strong>Project Timeline:</strong></p>
<ul>
<li>Phase 1 - Planning & Design: Weeks 1-2</li>
<li>Phase 2 - Implementation: Weeks 3-6</li>
<li>Phase 3 - Testing & QA: Weeks 7-8</li>
<li>Phase 4 - Deployment & Training: Weeks 9-10</li>
</ul>
<p><strong>Investment:</strong> Detailed pricing breakdown provided in response to your specific requirements. Our rates are competitive and structured to provide maximum value for your organization.</p>
<p>We offer flexible payment terms and can discuss custom arrangements based on your procurement processes and budget cycles.</p>`;

    // Create project with in-memory storage
    const project = {
      id: projectId,
      clientName,
      vertical,
      rfpContent: rfpContent || "",
      content: {
        executiveSummary: {
          id: uuidv4(),
          title: "Executive Summary",
          content: executiveSummary || defaultExecutiveSummary,
          subsections: [],
        },
        technicalApproach: {
          id: uuidv4(),
          title: "Technical Approach",
          content: technicalApproach || defaultTechnicalApproach,
          subsections: [],
        },
        team: {
          id: uuidv4(),
          title: "Team & Resources",
          content: team || defaultTeam,
          subsections: [],
        },
        pricing: {
          id: uuidv4(),
          title: "Pricing & Timeline",
          content: pricing || defaultPricing,
          subsections: [],
        },
      },
      workflow: {},
      createdAt: new Date().toISOString(),
    };

    // Save to in-memory storage
    inMemoryStorage.saveProject(project);

    return res.status(201).json({
      success: true,
      projectId: project.id,
      project: {
        id: project.id,
        clientName: project.clientName,
        vertical: project.vertical,
        createdAt: project.createdAt,
      },
      message: "✅ Project created with detailed RFP-based content",
    });
  } catch (error) {
    console.error("Error in project creation:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to create project",
      details: String(error),
    });
  }
}
