import type { NextApiRequest, NextApiResponse } from "next";
import { v4 as uuidv4 } from "uuid";
import { inMemoryStorage } from "@/lib/in-memory-storage";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === "GET") {
      // Get all templates or filter by vertical
      const { vertical } = req.query;

      let templates;
      if (vertical && typeof vertical === "string") {
        templates = inMemoryStorage.getTemplatesByVertical(vertical);
      } else {
        templates = inMemoryStorage.getAllTemplates();
      }

      return res.status(200).json({
        success: true,
        templates,
        count: templates.length,
        message: "Templates retrieved from in-memory storage",
      });
    }

    if (req.method === "POST") {
      // Save a new template
      const { vertical, sectionName, content } = req.body;

      if (!vertical || !sectionName || !content) {
        return res.status(400).json({
          success: false,
          error: "Missing required fields: vertical, sectionName, content",
        });
      }

      const template = {
        id: uuidv4(),
        vertical,
        sectionName,
        content,
        usageCount: 0,
        createdAt: new Date().toISOString(),
      };

      inMemoryStorage.saveTemplate(template);

      return res.status(201).json({
        success: true,
        template,
        message: "Template saved to in-memory storage",
      });
    }

    if (req.method === "DELETE") {
      // Delete a template
      const { id } = req.query;

      if (!id || typeof id !== "string") {
        return res.status(400).json({
          success: false,
          error: "Missing template ID",
        });
      }

      const deleted = inMemoryStorage.deleteTemplate(id);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          error: "Template not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Template deleted from in-memory storage",
      });
    }

    return res.status(405).json({
      success: false,
      error: "Method not allowed",
    });
  } catch (error) {
    console.error("Error in templates API:", error);
    return res.status(500).json({
      success: false,
      error: "Internal server error",
      details: String(error),
    });
  }
}
