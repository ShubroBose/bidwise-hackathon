import type { NextApiRequest, NextApiResponse } from "next";
import { v4 as uuidv4 } from "uuid";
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
    const { section, title, content } = req.body;

    if (!id || typeof id !== "string") {
      return res.status(400).json({ error: "Missing project ID" });
    }

    if (!section || !title) {
      return res.status(400).json({
        error: "Missing required fields: section, title",
      });
    }

    // Get project from in-memory storage
    const project = inMemoryStorage.getProject(id);

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    // Create new subsection
    const newSubsection = {
      id: uuidv4(),
      title,
      content: content || "<p>Edit this subsection...</p>",
    };

    // Add subsection to the section
    if (project.content[section]) {
      if (!project.content[section].subsections) {
        project.content[section].subsections = [];
      }
      project.content[section].subsections.push(newSubsection);

      // Update project in storage
      inMemoryStorage.updateProject(id, project);

      console.log(`✅ Subsection "${title}" added to section "${section}"`);

      return res.status(201).json({
        success: true,
        subsection: newSubsection,
        message: `✅ Subsection "${title}" created successfully`,
      });
    } else {
      return res.status(400).json({
        error: `Section "${section}" not found in project`,
      });
    }
  } catch (error) {
    console.error("Error creating subsection:", error);
    return res.status(500).json({
      error: "Failed to create subsection",
      details: String(error),
    });
  }
}
