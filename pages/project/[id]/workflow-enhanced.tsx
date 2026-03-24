import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { getTeamMembers } from "@/lib/team-manager";

interface Subsection {
  id: string;
  title: string;
  content: string;
}

interface ContentSection {
  title: string;
  subsections?: Subsection[];
}

interface Project {
  id: string;
  clientName: string;
  content: Record<string, ContentSection>;
}

const TABS = [
  { id: "executiveSummary", label: "Executive Summary", icon: "📋" },
  { id: "technicalApproach", label: "Technical Approach", icon: "⚙️" },
  { id: "team", label: "Team & Resources", icon: "👥" },
  { id: "pricing", label: "Pricing & Timeline", icon: "💰" },
];

export default function WorkflowBuilderEnhanced() {
  const router = useRouter();
  const { id } = router.query;
  const [project, setProject] = useState<Project | null>(null);
  const [assignments, setAssignments] = useState<
    Record<string, Record<string, string>>
  >({});
  const [saving, setSaving] = useState(false);
  const teamMembers = getTeamMembers();

  useEffect(() => {
    if (!id) return;

    const fetchProject = async () => {
      try {
        const response = await fetch(`/api/project/${id}`);
        if (response.ok) {
          const data = await response.json();
          setProject(data);
        }
      } catch (error) {
        console.error("Failed to fetch project:", error);
      }
    };

    fetchProject();
  }, [id]);

  const handleTabAssignment = (tabId: string, memberId: string) => {
    setAssignments((prev) => ({
      ...prev,
      [tabId]: {
        ...prev[tabId],
        _main: memberId,
      },
    }));
  };

  const handleSubsectionAssignment = (
    tabId: string,
    subsectionId: string,
    memberId: string
  ) => {
    setAssignments((prev) => ({
      ...prev,
      [tabId]: {
        ...prev[tabId],
        [subsectionId]: memberId,
      },
    }));
  };

  const handleSave = async () => {
    if (!Object.keys(assignments).length) {
      alert("Please assign at least one resource (optional)");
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

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <p className="text-gray-600">Loading project...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold text-blue-600">🔄 Workflow Manager</h1>
          <p className="text-sm text-gray-600">
            Assign team members to proposal sections and subsections
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow p-8">
          <p className="text-gray-600 mb-8">
            Optionally assign team members to each proposal section and subsection. They will
            be listed as owners in the exported documents.
          </p>

          <div className="space-y-8">
            {TABS.map((tab) => {
              const section = project.content[tab.id];
              if (!section) return null;

              return (
                <div
                  key={tab.id}
                  className="border border-gray-300 p-6 rounded-lg bg-gradient-to-r from-blue-50 to-white"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-6">
                    {tab.icon} {tab.label}
                  </h3>

                  {/* Main Section Assignment (Optional) */}
                  <div className="mb-6 p-4 bg-white rounded-lg border border-gray-200">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Section Owner (Optional)
                    </label>
                    <select
                      value={assignments[tab.id]?._main || ""}
                      onChange={(e) =>
                        handleTabAssignment(tab.id, e.target.value)
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">-- No Assignment --</option>
                      {teamMembers.map((member) => (
                        <option key={member.id} value={member.id}>
                          {member.name} ({member.role})
                        </option>
                      ))}
                    </select>

                    {assignments[tab.id]?._main && (
                      <div className="mt-3 p-2 bg-green-50 rounded text-green-700 text-sm">
                        ✅ Assigned to{" "}
                        {
                          teamMembers.find(
                            (m) => m.id === assignments[tab.id]?._main
                          )?.name
                        }
                      </div>
                    )}
                  </div>

                  {/* Subsections */}
                  {section.subsections && section.subsections.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="font-bold text-gray-800 mb-3">
                        Subsections:
                      </h4>
                      {section.subsections.map((subsection) => (
                        <div
                          key={subsection.id}
                          className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                        >
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {subsection.title} (Optional)
                          </label>
                          <select
                            value={
                              assignments[tab.id]?.[subsection.id] || ""
                            }
                            onChange={(e) =>
                              handleSubsectionAssignment(
                                tab.id,
                                subsection.id,
                                e.target.value
                              )
                            }
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">-- No Assignment --</option>
                            {teamMembers.map((member) => (
                              <option key={member.id} value={member.id}>
                                {member.name} ({member.role})
                              </option>
                            ))}
                          </select>

                          {assignments[tab.id]?.[subsection.id] && (
                            <div className="mt-2 p-2 bg-green-50 rounded text-green-700 text-sm">
                              ✅ Assigned to{" "}
                              {
                                teamMembers.find(
                                  (m) =>
                                    m.id ===
                                    assignments[tab.id]?.[subsection.id]
                                )?.name
                              }
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {(!section.subsections ||
                    section.subsections.length === 0) && (
                    <p className="text-sm text-gray-500 italic">
                      No subsections yet. Add subsections in the editor for
                      more granular assignments.
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-12">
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
              Skip to Editor
            </Link>
          </div>

          {/* Info Box */}
          <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-bold text-blue-900 mb-2">💡 About Workflow</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>✓ All assignments are completely optional</li>
              <li>✓ Assigned team members will appear as "owners" in exports</li>
              <li>✓ You can assign owners to main sections or subsections</li>
              <li>✓ Update assignments anytime from the editor</li>
              <li>✓ Use this to track who's responsible for each section</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
