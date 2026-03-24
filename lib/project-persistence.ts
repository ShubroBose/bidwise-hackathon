// Client-side project list persistence
// Stores project IDs and metadata in localStorage for quick access

export interface ProjectMetadata {
  id: string;
  clientName: string;
  vertical: string;
  createdAt: string;
}

const STORAGE_KEY = "bidwise_projects";

export function saveProjectMetadata(id: string, metadata: Omit<ProjectMetadata, "id">) {
  try {
    const projects = getAllProjectMetadata();
    const existingIndex = projects.findIndex((p) => p.id === id);

    const projectData: ProjectMetadata = {
      id,
      ...metadata,
    };

    if (existingIndex >= 0) {
      projects[existingIndex] = projectData;
    } else {
      projects.push(projectData);
    }

    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    }
  } catch (error) {
    console.log("Could not save project metadata:", error);
  }
}

export function getAllProjectMetadata(): ProjectMetadata[] {
  try {
    if (typeof window === "undefined") return [];
    
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log("Could not retrieve project metadata:", error);
    return [];
  }
}

export function getProjectMetadata(id: string): ProjectMetadata | undefined {
  const projects = getAllProjectMetadata();
  return projects.find((p) => p.id === id);
}

export function deleteProjectMetadata(id: string) {
  try {
    const projects = getAllProjectMetadata().filter((p) => p.id !== id);

    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    }
  } catch (error) {
    console.log("Could not delete project metadata:", error);
  }
}

export function clearAllProjects() {
  try {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch (error) {
    console.log("Could not clear projects:", error);
  }
}
