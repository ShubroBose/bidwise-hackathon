export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email?: string;
  availability?: string;
}

// Demo team members (client-side)
const DEMO_TEAM: TeamMember[] = [
  {
    id: "tm-001",
    name: "Sarah Johnson",
    role: "Solution Architect",
    email: "sarah@company.com",
    availability: "Full-time",
  },
  {
    id: "tm-002",
    name: "John Smith",
    role: "Senior Engineer",
    email: "john@company.com",
    availability: "Full-time",
  },
  {
    id: "tm-003",
    name: "Maria Garcia",
    role: "Delivery Lead",
    email: "maria@company.com",
    availability: "Full-time",
  },
  {
    id: "tm-004",
    name: "James Chen",
    role: "Finance Manager",
    email: "james@company.com",
    availability: "Part-time",
  },
];

export function getTeamMembers(): TeamMember[] {
  return DEMO_TEAM;
}

export function getTeamMemberById(id: string): TeamMember | undefined {
  return DEMO_TEAM.find((member) => member.id === id);
}

export function getTeamMembersByRole(role: string): TeamMember[] {
  return DEMO_TEAM.filter((member) => member.role === role);
}
