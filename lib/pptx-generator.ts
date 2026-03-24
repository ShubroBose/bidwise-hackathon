import { execSync } from "child_process";
import fs from "fs";
import path from "path";

export async function generatePPTX(
  clientName: string,
  content: {
    executiveSummary: string;
    technicalApproach: string;
    team: string;
    pricing: string;
  },
  rfpAnalysis: string
): Promise<Buffer> {
  // Create Python script to generate PPTX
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
        # Background
        background = slide.background
        fill = background.fill
        fill.solid()
        fill.fore_color.rgb = RGBColor(25, 118, 210)  # Blue
        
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

    def add_content_slide(title, content):
        slide = prs.slides.add_slide(blank_slide_layout)
        
        # Title
        title_box = slide.shapes.add_textbox(Inches(0.5), Inches(0.5), Inches(9), Inches(1))
        title_frame = title_box.text_frame
        title_frame.word_wrap = True
        title_frame.text = title
        for paragraph in title_frame.paragraphs:
            for run in paragraph.runs:
                run.font.size = Pt(44)
                run.font.bold = True
                run.font.color.rgb = RGBColor(25, 118, 210)
        
        # Content
        content_box = slide.shapes.add_textbox(Inches(0.5), Inches(1.75), Inches(9), Inches(5.25))
        content_frame = content_box.text_frame
        content_frame.word_wrap = True
        content_frame.text = content
        for paragraph in content_frame.paragraphs:
            for run in paragraph.runs:
                run.font.size = Pt(14)
                run.font.color.rgb = RGBColor(0, 0, 0)

    # Add slides
    add_title_slide("${clientName}", "RFP Response Proposal")
    add_content_slide("RFP Analysis", "${rfpAnalysis.replace('"', '\\"')}")
    add_content_slide("Executive Summary", "${content.executiveSummary.replace('"', '\\"')}")
    add_content_slide("Technical Approach", "${content.technicalApproach.replace('"', '\\"')}")
    add_content_slide("Team & Resources", "${content.team.replace('"', '\\"')}")
    add_content_slide("Pricing & Timeline", "${content.pricing.replace('"', '\\"')}")

    # Save
    output_path = "/tmp/proposal.pptx"
    prs.save(output_path)
    print(output_path)
except Exception as e:
    print(f"ERROR: {str(e)}", file=sys.stderr)
    sys.exit(1)
`;

  // Write and execute Python script
  const scriptPath = path.join("/tmp", `generate-pptx-${Date.now()}.py`);
  fs.writeFileSync(scriptPath, pythonScript);

  try {
    const output = execSync(`python3 ${scriptPath}`, { 
      encoding: "utf-8",
      stdio: ["pipe", "pipe", "pipe"]
    }).trim();
    
    if (!output || output.startsWith("ERROR")) {
      throw new Error("PPTX generation failed: " + output);
    }

    const pptxBuffer = fs.readFileSync(output);
    
    // Clean up
    try { fs.unlinkSync(scriptPath); } catch {}
    try { fs.unlinkSync(output); } catch {}
    
    return pptxBuffer;
  } catch (error) {
    try { fs.unlinkSync(scriptPath); } catch {}
    console.error("PPTX generation error:", error);
    throw new Error(`Failed to generate PPTX: ${error}`);
  }
}
