import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";

const PROJECTS_FILE = path.join(process.cwd(), "projects.json");

export interface Project {
  id: string;
  clientName: string;
  vertical: string;
  deadline: string;
  rfpContent: string;
  rfpAnalysis: string;
  content: {
    executiveSummary: string;
    technicalApproach: string;
    team: string;
    pricing: string;
  };
  createdAt: string;
  updatedAt: string;
}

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
      executiveSummary: "",
      technicalApproach: "",
      team: "",
      pricing: "",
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

export function deleteProject(id: string): boolean {
  const projects = readProjects();
  const index = projects.projects.findIndex((p) => p.id === id);

  if (index === -1) return false;

  projects.projects.splice(index, 1);
  writeProjects(projects);
  return true;
}
