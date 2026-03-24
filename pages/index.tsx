import Link from "next/link";
import { useEffect, useState } from "react";
import { getAllProjectMetadata, ProjectMetadata } from "@/lib/project-persistence";

export default function Home() {
  const [projects, setProjects] = useState<ProjectMetadata[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load projects from localStorage
    setProjects(getAllProjectMetadata());
    setLoading(false);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">📋 BIDWISE</h1>
              <p className="text-gray-600 mt-1">
                AI-Powered RFP Response Accelerator
              </p>
            </div>
            <Link
              href="/create-project"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition text-lg"
            >
              + New Project
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Welcome to BIDWISE
          </h2>
          <p className="text-gray-600 mb-6">
            Transform your RFP response process with AI-powered content generation, professional exports, and collaborative workflows.
          </p>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="text-3xl mb-2">🤖</div>
              <h3 className="font-bold text-gray-900">AI-Powered</h3>
              <p className="text-sm text-gray-600">Generate detailed content with Claude AI</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="text-3xl mb-2">📁</div>
              <h3 className="font-bold text-gray-900">Professional Exports</h3>
              <p className="text-sm text-gray-600">Export to Word and PowerPoint</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <div className="text-3xl mb-2">👥</div>
              <h3 className="font-bold text-gray-900">Team Collaboration</h3>
              <p className="text-sm text-gray-600">Assign sections to team members</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="max-w-6xl mx-auto px-6 pb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Projects</h2>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading projects...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No Projects Yet</h3>
            <p className="text-gray-600 mb-6">
              Create your first RFP response project to get started
            </p>
            <Link
              href="/create-project"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg"
            >
              Create Project
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/project/${project.id}/edit-enhanced`}
              >
                <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 cursor-pointer border-l-4 border-blue-600">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {project.clientName}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        Vertical: {project.vertical}
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        Created: {new Date(project.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-1 px-4 rounded text-sm">
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Key Features</h2>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">📚 Training Module</h3>
              <p className="text-gray-600">
                Upload and manage training materials for team reference during proposal creation
              </p>
              <Link href="/training-module" className="text-blue-600 hover:underline mt-2">
                Access Training Module →
              </Link>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">💾 Smart Storage</h3>
              <p className="text-gray-600">
                All your projects are securely saved and accessible from anywhere
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
