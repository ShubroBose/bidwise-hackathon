import type { NextApiRequest, NextApiResponse } from "next";
import { inMemoryStorage } from "@/lib/in-memory-storage";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { id } = req.query;

  if (!id || typeof id !== "string") {
    return res.status(400).json({ error: "Missing project ID" });
  }

  try {
    if (req.method === "GET") {
      // Get project from in-memory storage
      const project = inMemoryStorage.getProject(id);

      if (!project) {
        return res.status(404).json({
          error: "Project not found",
          message: "The project may have been cleared if the server restarted",
        });
      }

      return res.status(200).json(project);
    }

    if (req.method === "PUT") {
      // Update project
      const project = inMemoryStorage.getProject(id);

      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }

      const updated = inMemoryStorage.updateProject(id, req.body);

      if (!updated) {
        return res.status(500).json({ error: "Failed to update project" });
      }

      const updatedProject = inMemoryStorage.getProject(id);
      return res.status(200).json(updatedProject);
    }

    if (req.method === "DELETE") {
      // Delete project
      const deleted = inMemoryStorage.deleteProject(id);

      if (!deleted) {
        return res.status(404).json({ error: "Project not found" });
      }

      return res.status(200).json({ success: true, message: "Project deleted" });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (error) {
    console.error("Error in project API:", error);
    return res.status(500).json({
      error: "Internal server error",
      details: String(error),
    });
  }
}
