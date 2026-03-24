import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";

export interface ContentSection {
  id: string;
  title: string;
  content: string; // HTML format
  subsections?: ContentSubsection[];
}

export interface ContentSubsection {
  id: string;
  title: string;
  content: string; // HTML format
}

export interface Project {
  id: string;
  clientName: string;
  vertical: string;
  deadline: string;
  rfpContent: string;
  rfpAnalysis: string;
  content: {
    executiveSummary: ContentSection;
    technicalApproach: ContentSection;
    team: ContentSection;
    pricing: ContentSection;
  };
  workflow?: {
    executiveSummary?: {
      assignedTo?: string; // team member ID
      subsectionAssignments?: Record<string, string>; // subsection ID -> team member ID
    };
    technicalApproach?: {
      assignedTo?: string;
      subsectionAssignments?: Record<string, string>;
    };
    team?: {
      assignedTo?: string;
      subsectionAssignments?: Record<string, string>;
    };
    pricing?: {
      assignedTo?: string;
      subsectionAssignments?: Record<string, string>;
    };
  };
  createdAt: string;
  updatedAt: string;
}

const PROJECTS_FILE = path.join(process.cwd(), "projects.json");

function ensureProjectsFile() {
  if (!fs.existsSync(PROJECTS_FILE)) {
    fs.writeFileSync(PROJECTS_FILE, JSON.stringify({ projects: [] }, null, 2));
  }
}

function readProjects(): { projects: Project[] } {
  ensureProjectsFile();
  try {
    const data = fs.readFileSync(PROJECTS_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return { projects: [] };
  }
}

function writeProjects(data: { projects: Project[] }) {
  ensureProjectsFile();
  fs.writeFileSync(PROJECTS_FILE, JSON.stringify(data, null, 2));
}

// Helper to create default content section
function createContentSection(title: string, content: string = ""): ContentSection {
  return {
    id: uuidv4(),
    title,
    content: content || `<p></p>`,
    subsections: [],
  };
}

export function createProject(
  clientName: string,
  vertical: string,
  deadline: string,
  rfpContent: string
): string {
  const projects = readProjects();
  const id = uuidv4();
  const now = new Date().toISOString();

  projects.projects.push({
    id,
    clientName,
    vertical,
    deadline,
    rfpContent,
    rfpAnalysis: "",
    content: {
      executiveSummary: createContentSection("Executive Summary"),
      technicalApproach: createContentSection("Technical Approach"),
      team: createContentSection("Team & Resources"),
      pricing: createContentSection("Pricing & Timeline"),
    },
    workflow: {
      executiveSummary: { subsectionAssignments: {} },
      technicalApproach: { subsectionAssignments: {} },
      team: { subsectionAssignments: {} },
      pricing: { subsectionAssignments: {} },
    },
    createdAt: now,
    updatedAt: now,
  });

  writeProjects(projects);
  return id;
}

export function getProject(id: string): Project | null {
  const projects = readProjects();
  return projects.projects.find((p) => p.id === id) || null;
}

export function getAllProjects(): Project[] {
  const projects = readProjects();
  return projects.projects.sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function updateProject(
  id: string,
  updates: Partial<Project>
): Project | null {
  const projects = readProjects();
  const index = projects.projects.findIndex((p) => p.id === id);

  if (index === -1) return null;

  projects.projects[index] = {
    ...projects.projects[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  writeProjects(projects);
  return projects.projects[index];
}

export function updateProjectContent(
  id: string,
  section: "executiveSummary" | "technicalApproach" | "team" | "pricing",
  content: ContentSection
): Project | null {
  const project = getProject(id);
  if (!project) return null;

  project.content[section] = content;
  return updateProject(id, { content: project.content });
}

export function addSubsection(
  id: string,
  section: "executiveSummary" | "technicalApproach" | "team" | "pricing",
  subsection: ContentSubsection
): Project | null {
  const project = getProject(id);
  if (!project) return null;

  if (!project.content[section].subsections) {
    project.content[section].subsections = [];
  }

  project.content[section].subsections!.push(subsection);
  return updateProject(id, { content: project.content });
}

export function updateSubsection(
  projectId: string,
  section: "executiveSummary" | "technicalApproach" | "team" | "pricing",
  subsectionId: string,
  content: string
): Project | null {
  const project = getProject(projectId);
  if (!project) return null;

  const subsections = project.content[section].subsections || [];
  const subsectionIndex = subsections.findIndex((s) => s.id === subsectionId);

  if (subsectionIndex === -1) return null;

  subsections[subsectionIndex].content = content;
  project.content[section].subsections = subsections;

  return updateProject(projectId, { content: project.content });
}

export function deleteProject(id: string): boolean {
  const projects = readProjects();
  const index = projects.projects.findIndex((p) => p.id === id);

  if (index === -1) return false;

  projects.projects.splice(index, 1);
  writeProjects(projects);
  return true;
}
