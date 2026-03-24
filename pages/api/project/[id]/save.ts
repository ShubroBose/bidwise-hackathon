import type { NextApiRequest, NextApiResponse } from "next";
import { inMemoryStorage } from "@/lib/in-memory-storage";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { id } = req.query;
    const { section, subsectionId, content } = req.body;

    if (!id || typeof id !== "string") {
      return res.status(400).json({ error: "Missing project ID" });
    }

    if (!section || !content) {
      return res.status(400).json({
        error: "Missing required fields: section, content",
      });
    }

    // Get project from in-memory storage
    const project = inMemoryStorage.getProject(id);

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    // Update content
    if (subsectionId) {
      // Update subsection content
      if (
        project.content[section] &&
        project.content[section].subsections
      ) {
        const subsection = project.content[section].subsections.find(
          (s: any) => s.id === subsectionId
        );
        if (subsection) {
          subsection.content = content;
        }
      }
    } else {
      // Update section content
      if (project.content[section]) {
        project.content[section].content = content;
      }
    }

    // Save updated project to in-memory storage
    inMemoryStorage.updateProject(id, project);

    return res.status(200).json({
      success: true,
      message: "Content saved to memory",
      project,
    });
  } catch (error) {
    console.error("Error saving content:", error);
    return res.status(500).json({
      error: "Failed to save content",
      details: String(error),
    });
  }
}
