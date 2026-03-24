import { NextApiRequest, NextApiResponse } from "next";
import { updateProject, updateSubsection } from "@/lib/storage-enhanced";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { id } = req.query;

  if (typeof id !== "string") {
    return res.status(400).json({ error: "Invalid project ID" });
  }

  const { section, subsectionId, content } = req.body;

  if (!section) {
    return res.status(400).json({ error: "Section is required" });
  }

  try {
    let updated;

    if (subsectionId) {
      // Update subsection with HTML content
      updated = updateSubsection(id, section as any, subsectionId, content);
    } else {
      // Update main section with HTML content
      const project = require("@/lib/storage").getProject(id);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }

      project.content[section].content = content;
      updated = updateProject(id, { content: project.content });
    }

    if (!updated) {
      return res.status(404).json({ error: "Project not found" });
    }

    return res.json({ success: true, project: updated });
  } catch (error) {
    console.error("Save error:", error);
    return res.status(500).json({ error: String(error) });
  }
}
