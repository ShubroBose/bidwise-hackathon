// In-memory storage for serverless environments
// Data persists during the request lifecycle and across concurrent requests
// Resets on deployment/server restart (acceptable for MVP)

export interface StoredProject {
  id: string;
  clientName: string;
  vertical: string;
  content: Record<string, any>;
  workflow?: Record<string, any>;
  createdAt: string;
}

export interface StoredTemplate {
  id: string;
  vertical: string;
  sectionName: string;
  content: string;
  usageCount: number;
  createdAt: string;
}

// In-memory storage
let projectsStore: Record<string, StoredProject> = {};
let templatesStore: Record<string, StoredTemplate> = {};

// Helper to initialize demo data
function initializeDemoData() {
  if (Object.keys(projectsStore).length === 0) {
    console.log("Initializing in-memory storage with demo data");
  }
}

// PROJECT OPERATIONS
export function saveProject(project: StoredProject): void {
  initializeDemoData();
  projectsStore[project.id] = project;
  console.log(`✅ Project saved to memory: ${project.id}`);
}

export function getProject(id: string): StoredProject | undefined {
  initializeDemoData();
  return projectsStore[id];
}

export function getAllProjects(): StoredProject[] {
  initializeDemoData();
  return Object.values(projectsStore);
}

export function deleteProject(id: string): boolean {
  initializeDemoData();
  if (projectsStore[id]) {
    delete projectsStore[id];
    console.log(`✅ Project deleted from memory: ${id}`);
    return true;
  }
  return false;
}

export function updateProject(
  id: string,
  updates: Partial<StoredProject>
): boolean {
  initializeDemoData();
  if (projectsStore[id]) {
    projectsStore[id] = { ...projectsStore[id], ...updates };
    console.log(`✅ Project updated in memory: ${id}`);
    return true;
  }
  return false;
}

// TEMPLATE OPERATIONS
export function saveTemplate(template: StoredTemplate): void {
  initializeDemoData();
  templatesStore[template.id] = template;
  console.log(`✅ Template saved to memory: ${template.id}`);
}

export function getTemplate(id: string): StoredTemplate | undefined {
  initializeDemoData();
  return templatesStore[id];
}

export function getAllTemplates(): StoredTemplate[] {
  initializeDemoData();
  return Object.values(templatesStore);
}

export function getTemplatesByVertical(vertical: string): StoredTemplate[] {
  initializeDemoData();
  return Object.values(templatesStore).filter((t) => t.vertical === vertical);
}

export function deleteTemplate(id: string): boolean {
  initializeDemoData();
  if (templatesStore[id]) {
    delete templatesStore[id];
    console.log(`✅ Template deleted from memory: ${id}`);
    return true;
  }
  return false;
}

export function updateTemplateUsage(id: string): boolean {
  initializeDemoData();
  if (templatesStore[id]) {
    templatesStore[id].usageCount++;
    return true;
  }
  return false;
}

// STATISTICS
export function getStorageStats() {
  initializeDemoData();
  return {
    projectCount: Object.keys(projectsStore).length,
    templateCount: Object.keys(templatesStore).length,
    totalMemoryUsage: JSON.stringify(projectsStore).length + JSON.stringify(templatesStore).length,
  };
}

// RESET (for testing)
export function resetStorage(): void {
  projectsStore = {};
  templatesStore = {};
  console.log("✅ Storage reset");
}

export const inMemoryStorage = {
  // Projects
  saveProject,
  getProject,
  getAllProjects,
  deleteProject,
  updateProject,

  // Templates
  saveTemplate,
  getTemplate,
  getAllTemplates,
  getTemplatesByVertical,
  deleteTemplate,
  updateTemplateUsage,

  // Utilities
  getStorageStats,
  resetStorage,
};
