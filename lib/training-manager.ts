import fs from "fs";
import path from "path";
import { analyzeRFP } from "./claude";

export interface TrainingTemplate {
  id: string;
  fileName: string;
  vertical: string;
  fileType: string;
  analysis: string;
  uploadedAt: string;
  details: {
    sectionCount?: number;
    keyPoints?: string[];
    tone?: string;
    structure?: string;
    customNotes?: string;
  };
}

const TEMPLATES_DIR = path.join(process.cwd(), "templates");

function ensureDir() {
  if (!fs.existsSync(TEMPLATES_DIR)) {
    fs.mkdirSync(TEMPLATES_DIR, { recursive: true });
  }
}

export async function analyzeUploadedTemplate(
  fileContent: string,
  fileName: string,
  vertical: string,
  fileType: string
): Promise<string> {
  const prompt = `You are analyzing a proposal template document for the ${vertical} industry.

File Name: ${fileName}
File Type: ${fileType}

Extract and analyze the following from this proposal:

1. **Overall Structure**: How many slides/sections? Organization?
2. **Section Breakdown**: What sections exist? In what order?
3. **Writing Style & Tone**: Formal, conversational, executive, technical?
4. **Key Formatting**: Headings, bullets, visual elements
5. **Common Section Types**: Executive summary, technical approach, team, pricing, etc.
6. **Boilerplate vs Custom**: Which parts repeat? Which need customization?
7. **Design Elements**: Colors, logos, visual style, branding
8. **Best Practices Identified**: What makes this proposal effective?

Document Content:
${fileContent.substring(0, 3000)}

Provide a detailed structural analysis that can be used to generate similar proposals for new RFPs in the ${vertical} vertical.`;

  try {
    const analysis = await analyzeRFP(prompt);
    return analysis;
  } catch (error) {
    throw new Error(`Failed to analyze template: ${error}`);
  }
}

export function saveTrainingTemplate(
  fileName: string,
  vertical: string,
  fileType: string,
  analysis: string,
  details?: Partial<TrainingTemplate["details"]>
): string {
  ensureDir();
  const id = `template-${Date.now()}`;

  const template: TrainingTemplate = {
    id,
    fileName,
    vertical,
    fileType,
    analysis,
    uploadedAt: new Date().toISOString(),
    details: {
      customNotes: "",
      ...details,
    },
  };

  fs.writeFileSync(
    path.join(TEMPLATES_DIR, `${id}.json`),
    JSON.stringify(template, null, 2)
  );

  return id;
}

export function getTrainingTemplates(): TrainingTemplate[] {
  ensureDir();
  try {
    const files = fs.readdirSync(TEMPLATES_DIR);
    const results: TrainingTemplate[] = [];

    for (const file of files) {
      if (file.endsWith(".json")) {
        try {
          const template = JSON.parse(
            fs.readFileSync(path.join(TEMPLATES_DIR, file), "utf-8")
          ) as TrainingTemplate;
          results.push(template);
        } catch {
          // Skip malformed files
        }
      }
    }

    return results.sort(
      (a, b) =>
        new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );
  } catch {
    return [];
  }
}

export function getTrainingTemplatesByVertical(vertical: string): TrainingTemplate[] {
  return getTrainingTemplates().filter((t) => t.vertical === vertical);
}

export function getTrainingTemplate(id: string): TrainingTemplate | null {
  ensureDir();
  const filePath = path.join(TEMPLATES_DIR, `${id}.json`);

  if (!fs.existsSync(filePath)) return null;

  try {
    return JSON.parse(fs.readFileSync(filePath, "utf-8")) as TrainingTemplate;
  } catch {
    return null;
  }
}

export function updateTrainingTemplateDetails(
  id: string,
  details: Partial<TrainingTemplate["details"]>
): TrainingTemplate | null {
  ensureDir();
  const template = getTrainingTemplate(id);

  if (!template) return null;

  template.details = {
    ...template.details,
    ...details,
  };

  const filePath = path.join(TEMPLATES_DIR, `${id}.json`);
  fs.writeFileSync(filePath, JSON.stringify(template, null, 2));

  return template;
}

export function deleteTrainingTemplate(id: string): boolean {
  ensureDir();
  const filePath = path.join(TEMPLATES_DIR, `${id}.json`);

  if (!fs.existsSync(filePath)) return false;

  try {
    fs.unlinkSync(filePath);
    return true;
  } catch {
    return false;
  }
}

export function getAllTrainingTemplates(): TrainingTemplate[] {
  return getTrainingTemplates();
}
