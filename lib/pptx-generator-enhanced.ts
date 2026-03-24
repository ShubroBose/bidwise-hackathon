import { execSync } from "child_process";
import fs from "fs";
import path from "path";

// Strip HTML tags and convert to plain text
function htmlToPlainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, "") // Remove HTML tags
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

// Limit text to reasonable length for slides
function truncateForSlide(text: string, maxChars: number = 800): string {
  if (text.length <= maxChars) return text;
  return text.substring(0, maxChars) + "...";
}

interface ContentSection {
  title: string;
  content: string;
  subsections?: Array<{ title: string; content: string }>;
}

export async function generateEnhancedPPTX(
  clientName: string,
  content: {
    executiveSummary: ContentSection;
    technicalApproach: ContentSection;
    team: ContentSection;
    pricing: ContentSection;
  },
  rfpAnalysis: string,
  workflowOwners?: Record<string, string> // section -> owner name mapping
): Promise<Buffer> {
  const pythonScript = `
import sys
try:
    from pptx import Presentation
    from pptx.util import Inches, Pt
    from pptx.enum.text import PP_ALIGN
    from pptx.dml.color import RGBColor
except ImportError:
    print("ERROR: python-pptx not installed", file=sys.stderr)
    sys.exit(1)

try:
    # Create presentation
    prs = Presentation()
    prs.slide_width = Inches(10)
    prs.slide_height = Inches(7.5)

    # Define blank slide layout
    blank_slide_layout = prs.slide_layouts[6]

    def add_title_slide(title, subtitle):
        slide = prs.slides.add_slide(blank_slide_layout)
        background = slide.background
        fill = background.fill
        fill.solid()
        fill.fore_color.rgb = RGBColor(25, 118, 210)
        
        left = Inches(0.5)
        top = Inches(2.5)
        width = Inches(9)
        height = Inches(2)
        
        title_box = slide.shapes.add_textbox(left, top, width, height)
        title_frame = title_box.text_frame
        title_frame.word_wrap = True
        title_frame.text = title
        for paragraph in title_frame.paragraphs:
            for run in paragraph.runs:
                run.font.size = Pt(54)
                run.font.bold = True
                run.font.color.rgb = RGBColor(255, 255, 255)
        
        subtitle_box = slide.shapes.add_textbox(left, top + Inches(1.5), width, height)
        subtitle_frame = subtitle_box.text_frame
        subtitle_frame.word_wrap = True
        subtitle_frame.text = subtitle
        for paragraph in subtitle_frame.paragraphs:
            for run in paragraph.runs:
                run.font.size = Pt(24)
                run.font.color.rgb = RGBColor(255, 255, 255)

    def add_content_slide(title, content, owner=None):
        slide = prs.slides.add_slide(blank_slide_layout)
        
        # Title with optional owner
        title_text = title
        if owner:
            title_text = f"{title} (Owner: {owner})"
        
        title_box = slide.shapes.add_textbox(Inches(0.5), Inches(0.5), Inches(9), Inches(1))
        title_frame = title_box.text_frame
        title_frame.word_wrap = True
        title_frame.text = title_text
        for paragraph in title_frame.paragraphs:
            for run in paragraph.runs:
                run.font.size = Pt(40)
                run.font.bold = True
                run.font.color.rgb = RGBColor(25, 118, 210)
        
        # Content
        content_box = slide.shapes.add_textbox(Inches(0.5), Inches(1.75), Inches(9), Inches(5.25))
        content_frame = content_box.text_frame
        content_frame.word_wrap = True
        content_frame.text = content
        for paragraph in content_frame.paragraphs:
            for run in paragraph.runs:
                run.font.size = Pt(13)
                run.font.color.rgb = RGBColor(0, 0, 0)

    # Add title slide
    add_title_slide("${clientName}", "RFP Response Proposal")

    # Add RFP Analysis
    analysis_text = """${rfpAnalysis.replace('"', '\\"').substring(0, 1500)}"""
    add_content_slide("RFP Analysis", analysis_text)

    # Add Executive Summary (with subsections)
    add_content_slide(
        "Executive Summary",
        """${htmlToPlainText(content.executiveSummary.content)
          .substring(0, 800)}""",
        "${workflowOwners?.executiveSummary || ''}"
    )

    # Add Executive Summary subsections
    ${
      content.executiveSummary.subsections
        ?.map(
          (sub, idx) => `
    add_content_slide(
        "Executive Summary - ${sub.title}",
        """${htmlToPlainText(sub.content).substring(0, 800)}""",
        "${workflowOwners?.executiveSummary || ''}"
    )
    `
        )
        .join("\n") || ""
    }

    # Add Technical Approach (with subsections)
    add_content_slide(
        "Technical Approach",
        """${htmlToPlainText(content.technicalApproach.content)
          .substring(0, 800)}""",
        "${workflowOwners?.technicalApproach || ''}"
    )

    # Add Technical Approach subsections
    ${
      content.technicalApproach.subsections
        ?.map(
          (sub, idx) => `
    add_content_slide(
        "Technical Approach - ${sub.title}",
        """${htmlToPlainText(sub.content).substring(0, 800)}""",
        "${workflowOwners?.technicalApproach || ''}"
    )
    `
        )
        .join("\n") || ""
    }

    # Add Team & Resources (with subsections)
    add_content_slide(
        "Team & Resources",
        """${htmlToPlainText(content.team.content).substring(0, 800)}""",
        "${workflowOwners?.team || ''}"
    )

    # Add Team subsections
    ${
      content.team.subsections
        ?.map(
          (sub, idx) => `
    add_content_slide(
        "Team - ${sub.title}",
        """${htmlToPlainText(sub.content).substring(0, 800)}""",
        "${workflowOwners?.team || ''}"
    )
    `
        )
        .join("\n") || ""
    }

    # Add Pricing & Timeline (with subsections)
    add_content_slide(
        "Pricing & Timeline",
        """${htmlToPlainText(content.pricing.content).substring(0, 800)}""",
        "${workflowOwners?.pricing || ''}"
    )

    # Add Pricing subsections
    ${
      content.pricing.subsections
        ?.map(
          (sub, idx) => `
    add_content_slide(
        "Pricing - ${sub.title}",
        """${htmlToPlainText(sub.content).substring(0, 800)}""",
        "${workflowOwners?.pricing || ''}"
    )
    `
        )
        .join("\n") || ""
    }

    # Save
    output_path = "/tmp/proposal.pptx"
    prs.save(output_path)
    print(output_path)
except Exception as e:
    print(f"ERROR: {str(e)}", file=sys.stderr)
    sys.exit(1)
`;

  const scriptPath = path.join("/tmp", `generate-pptx-${Date.now()}.py`);
  fs.writeFileSync(scriptPath, pythonScript);

  try {
    const output = execSync(`python3 ${scriptPath}`, {
      encoding: "utf-8",
      stdio: ["pipe", "pipe", "pipe"],
    }).trim();

    if (!output || output.startsWith("ERROR")) {
      throw new Error("PPTX generation failed: " + output);
    }

    const pptxBuffer = fs.readFileSync(output);

    try {
      fs.unlinkSync(scriptPath);
    } catch {}
    try {
      fs.unlinkSync(output);
    } catch {}

    return pptxBuffer;
  } catch (error) {
    try {
      fs.unlinkSync(scriptPath);
    } catch {}
    console.error("PPTX generation error:", error);
    throw new Error(`Failed to generate PPTX: ${error}`);
  }
}

export { htmlToPlainText, truncateForSlide };
