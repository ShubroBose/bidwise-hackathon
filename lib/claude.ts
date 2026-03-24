import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function analyzeRFP(rfpContent: string): Promise<string> {
  try {
    const response = await client.messages.create({
      model: "claude-opus-4-20250514",
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: `You are an expert consultant analyzing RFP documents.

Analyze this RFP and extract key information in bullet format:
- **Scope & Deliverables**: What does the client want to achieve?
- **Key Requirements**: Technical, team, timeline, compliance needs
- **Timeline**: Project duration and key milestones
- **Team Needs**: Required skills, seniority, team size
- **Success Metrics**: How will success be measured?

RFP Content:
${rfpContent}

Format as clear, scannable bullet points.`,
        },
      ],
    });

    return response.content[0].type === "text" ? response.content[0].text : "";
  } catch (error) {
    console.error("Error analyzing RFP:", error);
    throw error;
  }
}

export async function generateContent(
  rfpAnalysis: string,
  section: string
): Promise<string> {
  const sectionPrompts: Record<string, string> = {
    executiveSummary:
      "Write a compelling Executive Summary (150-200 words) that captures why your firm is the ideal partner for this engagement.",
    technicalApproach:
      "Write a detailed Technical Approach (200-250 words) describing how your firm will solve the client's problem, including methodology, phases, and key success factors.",
    team: "Write a Team & Resources section (150-200 words) describing the proposed team composition, their relevant experience, and how you'll ensure project success.",
    pricing:
      "Write a Pricing & Timeline section (150-200 words) with estimated project duration, key milestones, resource allocation, and estimated investment range.",
  };

  try {
    const response = await client.messages.create({
      model: "claude-opus-4-20250514",
      max_tokens: 600,
      messages: [
        {
          role: "user",
          content: `You are an expert proposal writer for a leading consulting firm.

${sectionPrompts[section] || "Write a proposal section"}

Context from RFP Analysis:
${rfpAnalysis}

Company Context:
- We are a technology consulting firm with 200+ experienced consultants
- Expertise in cloud infrastructure, data platforms, and enterprise transformation
- 15+ years of successful project delivery across various industries
- Strong track record with Fortune 500 companies
- Certifications: AWS, Google Cloud, Azure, Kubernetes, SOC2, ISO27001

Write in a professional, client-focused tone that is confident but not arrogant.
Focus on the client's success and your firm's ability to deliver.`,
        },
      ],
    });

    return response.content[0].type === "text" ? response.content[0].text : "";
  } catch (error) {
    console.error("Error generating content:", error);
    throw error;
  }
}
