import { NextApiRequest, NextApiResponse } from "next";
import fs from "fs";
import path from "path";

export interface WorkflowStep {
  tabId: string;
  memberId: string;
  status: "pending" | "in-progress" | "completed";
}

export interface Workflow {
  id: string;
  projectId: string;
  steps: WorkflowStep[];
  createdAt: string;
}

const WORKFLOWS_DIR = path.join(process.cwd(), "workflows");

function ensureDir() {
  if (!fs.existsSync(WORKFLOWS_DIR)) {
    fs.mkdirSync(WORKFLOWS_DIR, { recursive: true });
  }
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { id } = req.query;

  if (typeof id !== "string") {
    return res.status(400).json({ error: "Invalid project ID" });
  }

  if (req.method === "POST") {
    try {
      ensureDir();
      const { assignments } = req.body;

      const workflow: Workflow = {
        id: `workflow-${Date.now()}`,
        projectId: id,
        steps: Object.entries(assignments).map(([tabId, memberId]: [string, any]) => ({
          tabId,
          memberId,
          status: "pending" as const,
        })),
        createdAt: new Date().toISOString(),
      };

      fs.writeFileSync(
        path.join(WORKFLOWS_DIR, `${workflow.id}.json`),
        JSON.stringify(workflow, null, 2)
      );

      return res.json({ success: true, workflowId: workflow.id });
    } catch (error) {
      console.error("Workflow save error:", error);
      return res.status(500).json({ error: String(error) });
    }
  }

  if (req.method === "GET") {
    try {
      ensureDir();
      const files = fs.readdirSync(WORKFLOWS_DIR);

      for (const file of files) {
        try {
          const workflow = JSON.parse(
            fs.readFileSync(path.join(WORKFLOWS_DIR, file), "utf-8")
          ) as Workflow;
          if (workflow.projectId === id) {
            return res.json(workflow);
          }
        } catch {
          // Skip malformed files
        }
      }

      return res.status(404).json({ error: "Workflow not found" });
    } catch (error) {
      console.error("Workflow fetch error:", error);
      return res.status(500).json({ error: String(error) });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
