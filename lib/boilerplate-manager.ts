export interface Boilerplate {
  id: string;
  vertical: string;
  sectionName: string;
  content: string;
  usageCount: number;
  createdAt: string;
}

// Client-side stub - returns empty array
// Server-side should fetch from API
export function getBoilerplateByVertical(vertical: string): Boilerplate[] {
  return [];
}

export function saveBoilerplate(
  vertical: string,
  sectionName: string,
  content: string
): string {
  console.log("Note: Boilerplate operations require server-side implementation");
  return "";
}
