import type { NextApiRequest, NextApiResponse } from "next";
import { inMemoryStorage } from "@/lib/in-memory-storage";
import { Document, Packer, Paragraph, HeadingLevel, TextRun } from "docx";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const { id } = req.query;

    if (!id || typeof id !== "string") {
      return res.status(400).json({ error: "Missing project ID" });
    }

    const project = inMemoryStorage.getProject(id);

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    // Build Word document content from project data
    const paragraphs: Paragraph[] = [];

    // Title
    paragraphs.push(
      new Paragraph({
        text: `${project.clientName} - RFP Response`,
        heading: HeadingLevel.HEADING_1,
        spacing: { line: 360, lineRule: "auto" },
      })
    );

    paragraphs.push(
      new Paragraph({
        text: `Vertical: ${project.vertical}`,
        spacing: { line: 240 },
      })
    );

    paragraphs.push(
      new Paragraph({
        text: `Created: ${new Date(project.createdAt).toLocaleDateString()}`,
        spacing: { line: 240, after: 480 },
      })
    );

    // Add each section
    Object.entries(project.content).forEach(([key, section]) => {
      if (section && typeof section === "object" && "title" in section) {
        const sec = section as any;
        
        // Section heading
        paragraphs.push(
          new Paragraph({
            text: sec.title,
            heading: HeadingLevel.HEADING_2,
            spacing: { line: 360, before: 240, after: 240 },
          })
        );

        // Section content
        paragraphs.push(
          new Paragraph({
            text: stripHtml(sec.content),
            spacing: { line: 280, after: 240 },
          })
        );

        // Subsections if any
        if (sec.subsections && Array.isArray(sec.subsections)) {
          sec.subsections.forEach((sub: any) => {
            paragraphs.push(
              new Paragraph({
                text: sub.title,
                heading: HeadingLevel.HEADING_3,
                spacing: { line: 320, before: 120, after: 120 },
              })
            );

            paragraphs.push(
              new Paragraph({
                text: stripHtml(sub.content),
                spacing: { line: 280, after: 240 },
              })
            );
          });
        }
      }
    });

    // Create document
    const doc = new Document({
      sections: [
        {
          properties: {},
          children: paragraphs,
        },
      ],
    });

    // Generate document
    const buffer = await Packer.toBuffer(doc);

    // Set response headers
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${project.clientName.replace(/ /g, "_")}_RFP_Response.docx"`
    );

    res.send(buffer);
  } catch (error) {
    console.error("Error exporting document:", error);
    res.status(500).json({
      error: "Failed to export document",
      details: String(error),
    });
  }
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();
}
