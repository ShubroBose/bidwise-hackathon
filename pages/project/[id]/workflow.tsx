import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { getTeamMembers } from "@/lib/team-manager";

const TABS = [
  { id: "summary", label: "Executive Summary" },
  { id: "approach", label: "Technical Approach" },
  { id: "team", label: "Team & Resources" },
  { id: "pricing", label: "Pricing & Timeline" },
];

export default function WorkflowBuilder() {
  const router = useRouter();
  const { id } = router.query;
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const teamMembers = getTeamMembers();

  const handleAssignment = (tabId: string, memberId: string) => {
    setAssignments((prev) => ({
      ...prev,
      [tabId]: memberId,
    }));
  };

  const handleSave = async () => {
    if (Object.keys(assignments).length === 0) {
      alert("Please assign at least one team member to a section");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`/api/project/${id}/workflow`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignments }),
      });

      if (response.ok) {
        alert("✅ Workflow created successfully!");
        router.push(`/project/${id}/edit`);
      } else {
        throw new Error("Failed to save workflow");
      }
    } catch (error) {
      alert("Error saving workflow: " + String(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white sticky top-0">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">🔄 Create Workflow</h1>
          <p className="text-sm text-gray-600">Assign team members to proposal sections</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow p-8">
          <p className="text-gray-600 mb-8">
            Select a team member for each proposal section. They will be notified and can track progress.
          </p>

          <div className="space-y-6">
            {TABS.map((tab) => (
              <div key={tab.id} className="border border-gray-300 p-6 rounded-lg">
                <h3 className="text-lg font-bold text-gray-900 mb-4">{tab.label}</h3>

                <select
                  value={assignments[tab.id] || ""}
                  onChange={(e) => handleAssignment(tab.id, e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">-- Select Team Member --</option>
                  {teamMembers.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name} ({member.role})
                    </option>
                  ))}
                </select>

                {assignments[tab.id] && (
                  <div className="mt-3 p-3 bg-green-50 rounded text-green-700 text-sm">
                    ✅ Assigned to {teamMembers.find((m) => m.id === assignments[tab.id])?.name}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-4 mt-8">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition"
            >
              {saving ? "Creating Workflow..." : "✅ Create Workflow"}
            </button>
            <Link
              href={`/project/${id}/edit`}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 rounded-lg text-center transition"
            >
              Skip
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
