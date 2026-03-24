import type { NextApiRequest, NextApiResponse } from "next";
import { v4 as uuidv4 } from "uuid";
import { inMemoryStorage } from "@/lib/in-memory-storage";

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '1mb',
    },
  },
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { vertical, filename, fileSize, fileType } = req.body;

    if (!vertical || !filename) {
      return res.status(400).json({
        error: "Missing vertical or filename",
      });
    }

    // Check file size - reject files larger than 500KB
    if (fileSize && fileSize > 500 * 1024) {
      return res.status(413).json({
        success: false,
        error: "File too large",
        message: "Maximum file size is 500KB. Please upload a smaller file.",
        maxSize: "500KB",
      });
    }

    // Extract section name from filename
    const sectionName = filename
      .replace(/\.[^/.]+$/, "") // Remove extension
      .replace(/[-_]/g, " ")
      .replace(/\b\w/g, (l) => l.toUpperCase()); // Title case

    // Create template entry with metadata only (not full file content)
    const template = {
      id: uuidv4(),
      vertical,
      sectionName,
      content: `<p><strong>File:</strong> ${filename}</p><p><strong>Type:</strong> ${fileType || "Document"}</p><p><strong>Description:</strong> Training material uploaded for ${vertical}</p><p>This file has been registered in your template library. You can reference it or manually enter the content.</p>`,
      usageCount: 0,
      createdAt: new Date().toISOString(),
    };

    // Save to in-memory storage
    inMemoryStorage.saveTemplate(template);

    console.log(`✅ Training file registered: ${filename} for ${vertical}`);

    return res.status(200).json({
      success: true,
      message: `✅ File processed and saved: ${filename}`,
      template: {
        id: template.id,
        name: sectionName,
        vertical,
        filename,
      },
      note: "File metadata saved. Maximum file size: 500KB. For large files, please extract key content and paste directly.",
    });
  } catch (error) {
    console.error("Error processing upload:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to process file",
      details: String(error),
      message: "Please try uploading a smaller file (max 500KB) or paste content directly.",
    });
  }
}
