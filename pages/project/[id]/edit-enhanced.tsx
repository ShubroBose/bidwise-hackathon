import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import HtmlContentDisplay, {
  htmlContentStyles,
} from "@/components/HtmlContentDisplay";
import { getBoilerplateByVertical, saveBoilerplate } from "@/lib/boilerplate-manager";

interface ContentSection {
  id: string;
  title: string;
  content: string;
  subsections?: Array<{ id: string; title: string; content: string }>;
}

interface Project {
  id: string;
  clientName: string;
  vertical: string;
  content: Record<string, ContentSection>;
  workflow?: Record<string, any>;
}

const TABS = [
  { id: "executiveSummary", label: "Executive Summary", icon: "📋" },
  { id: "technicalApproach", label: "Technical Approach", icon: "⚙️" },
  { id: "team", label: "Team & Resources", icon: "👥" },
  { id: "pricing", label: "Pricing & Timeline", icon: "💰" },
];

export default function EditProject() {
  const router = useRouter();
  const { id } = router.query;
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentTab, setCurrentTab] = useState("executiveSummary");
  const [currentSubsection, setCurrentSubsection] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showBoilerplate, setShowBoilerplate] = useState(false);
  const [newSubsectionTitle, setNewSubsectionTitle] = useState("");
  const [showAddSubsection, setShowAddSubsection] = useState(false);
  const [workflowOwners, setWorkflowOwners] = useState<Record<string, string>>({});

  const boilerplateOptions = project
    ? getBoilerplateByVertical(project.vertical)
    : [];

  useEffect(() => {
    if (!id || typeof id !== "string") return;

    const fetchProject = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/project/${id}`);
        if (response.ok) {
          const data = await response.json();
          setProject(data);
          setEditText(data.content[currentTab]?.content || "");
          loadWorkflowOwners(data);
        } else {
          console.error("Failed to load project:", response.status);
        }
      } catch (error) {
        console.error("Failed to fetch project:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  const loadWorkflowOwners = async (proj: Project) => {
    if (proj.workflow) {
      const owners: Record<string, string> = {};
      for (const [section, data] of Object.entries(proj.workflow)) {
        if (data?.assignedTo) {
          owners[section] = data.assignedTo;
        }
      }
      setWorkflowOwners(owners);
    }
  };

  const handleTabChange = (tab: string) => {
    setCurrentTab(tab);
    setCurrentSubsection(null);
    setIsEditing(false);
    if (project) {
      setEditText(project.content[tab]?.content || "");
    }
  };

  const handleSubsectionClick = (subsectionId: string) => {
    setCurrentSubsection(
      currentSubsection === subsectionId ? null : subsectionId
    );
    if (currentSubsection !== subsectionId && project) {
      const subsection = project.content[currentTab]?.subsections?.find(
        (s) => s.id === subsectionId
      );
      if (subsection) {
        setEditText(subsection.content);
        setIsEditing(false);
      }
    }
  };

  const handleSaveContent = async () => {
    if (!project || !id) return;
    setIsSaving(true);

    try {
      const response = await fetch(`/api/project/${id}/save`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: currentTab,
          subsectionId: currentSubsection,
          content: editText,
        }),
      });

      if (response.ok) {
        alert("✅ Content saved!");
        setIsEditing(false);
        // Refresh project
        const refreshResponse = await fetch(`/api/project/${id}`);
        if (refreshResponse.ok) {
          const data = await refreshResponse.json();
          setProject(data);
        }
      }
    } catch (error) {
      alert("Error saving: " + String(error));
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddSubsection = async () => {
    if (!newSubsectionTitle.trim() || !project || !id) return;

    try {
      const response = await fetch(`/api/project/${id}/subsection`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: currentTab,
          title: newSubsectionTitle,
          content: "<p></p>",
        }),
      });

      if (response.ok) {
        alert("✅ Subsection added!");
        setNewSubsectionTitle("");
        setShowAddSubsection(false);
        // Refresh project
        const refreshResponse = await fetch(`/api/project/${id}`);
        if (refreshResponse.ok) {
          setProject(await refreshResponse.json());
        }
      }
    } catch (error) {
      alert("Error adding subsection: " + String(error));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <p className="text-gray-600">Loading project...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Project not found
          </h2>
          <p className="text-gray-600 mb-6">
            The project you're looking for doesn't exist or has expired.
          </p>
          <Link
            href="/create-project"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg"
          >
            Create a new project
          </Link>
        </div>
      </div>
    );
  }

  const section = project.content[currentTab];
  const currentSubsectionData = currentSubsection
    ? section.subsections?.find((s) => s.id === currentSubsection)
    : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {project.clientName} - RFP Response
              </h1>
              <p className="text-sm text-gray-600">Edit proposal content</p>
            </div>
            <div className="flex gap-3">
              <a
                href={`/api/document/${id}/export`}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition"
              >
                📄 Export to Word
              </a>
              <a
                href={`/api/document/${id}/pptx`}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg transition"
              >
                🎨 Export to PowerPoint
              </a>
              <Link
                href="/"
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-lg transition"
              >
                ← Back
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex gap-2 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`py-4 px-4 font-medium border-b-2 transition whitespace-nowrap ${
                  currentTab === tab.id
                    ? "border-blue-600 text-blue-600 bg-blue-50"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-3 gap-8">
          {/* Left: Subsections */}
          <div className="col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-bold text-gray-900 mb-4">📑 Subsections</h3>

              {section.subsections && section.subsections.length > 0 ? (
                <div className="space-y-2 mb-4">
                  {section.subsections.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => handleSubsectionClick(sub.id)}
                      className={`w-full text-left p-3 rounded-lg transition ${
                        currentSubsection === sub.id
                          ? "bg-blue-100 border-l-4 border-blue-600 text-blue-900"
                          : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                      }`}
                    >
                      {sub.title}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 mb-4">
                  No subsections yet
                </p>
              )}

              {!showAddSubsection ? (
                <button
                  onClick={() => setShowAddSubsection(true)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg"
                >
                  + Add Subsection
                </button>
              ) : (
                <div className="space-y-3 p-3 bg-green-50 rounded-lg">
                  <input
                    type="text"
                    placeholder="Subsection title..."
                    value={newSubsectionTitle}
                    onChange={(e) => setNewSubsectionTitle(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleAddSubsection}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-1 rounded"
                    >
                      Add
                    </button>
                    <button
                      onClick={() => {
                        setShowAddSubsection(false);
                        setNewSubsectionTitle("");
                      }}
                      className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold py-1 rounded"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Owner Info */}
            {workflowOwners[currentTab] && (
              <div className="bg-blue-50 rounded-lg p-4 mt-4 border border-blue-200">
                <p className="text-sm text-blue-900">
                  <strong>Assigned To:</strong>
                  <br />
                  {workflowOwners[currentTab]}
                </p>
              </div>
            )}
          </div>

          {/* Right: Content Editor */}
          <div className="col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-900 text-lg">
                  {currentSubsectionData ? currentSubsectionData.title : section.title}
                </h3>
                <div className="flex gap-2">
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg"
                    >
                      ✏️ Edit
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={handleSaveContent}
                        disabled={isSaving}
                        className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-lg"
                      >
                        {isSaving ? "Saving..." : "💾 Save"}
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Boilerplate Buttons */}
              {!isEditing && (
                <div className="mb-4 flex gap-2">
                  <button
                    onClick={() => setShowBoilerplate(!showBoilerplate)}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    📚 Use Boilerplate
                  </button>
                  <button
                    onClick={() => {
                      saveBoilerplate(
                        project.vertical,
                        currentSubsectionData?.title || section.title,
                        editText
                      );
                      alert("✅ Saved as boilerplate!");
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg text-sm"
                  >
                    💾 Save as Boilerplate
                  </button>
                </div>
              )}

              {/* Boilerplate Selector */}
              {showBoilerplate && !isEditing && (
                <div className="mb-4 p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-bold mb-3">Available Boilerplate</h4>
                  {boilerplateOptions.length === 0 ? (
                    <p className="text-sm text-gray-600">No saved boilerplate yet</p>
                  ) : (
                    boilerplateOptions.map((bp) => (
                      <button
                        key={bp.id}
                        onClick={() => {
                          setEditText(bp.content);
                          setShowBoilerplate(false);
                        }}
                        className="block w-full text-left p-2 hover:bg-purple-200 rounded mb-2 text-sm"
                      >
                        {bp.sectionName} (used {bp.usageCount} times)
                      </button>
                    ))
                  )}
                </div>
              )}

              {/* Editor or Viewer */}
              {isEditing ? (
                <textarea
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  placeholder="Enter content here..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  style={{ height: "500px" }}
                />
              ) : (
                <div className="border border-gray-300 rounded-lg p-6 bg-gray-50 max-h-96 overflow-y-auto">
                  <HtmlContentDisplay content={editText} />
                  <style jsx>{htmlContentStyles}</style>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
