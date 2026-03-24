import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { saveProjectMetadata } from "@/lib/project-persistence";

const DEMO_RFP = `REQUEST FOR PROPOSAL - ENTERPRISE CLOUD MIGRATION

CLIENT: Acme Corporation
DEADLINE: March 30, 2026
VERTICAL: Technology / SaaS

OVERVIEW:
Acme Corporation is seeking a consulting partner to lead our comprehensive cloud infrastructure migration initiative. We currently operate a hybrid environment with legacy on-premises systems that need modernization.

SCOPE:
- Migrate 50+ legacy applications to AWS cloud infrastructure
- Manage 200GB+ of critical business data
- Ensure zero data loss and minimal downtime
- Establish multi-region redundancy
- Implement CI/CD pipelines for faster deployments

REQUIREMENTS:
✓ Must have AWS Professional Certification
✓ 10+ years of enterprise transformation experience
✓ On-shore team (USA-based preferred)
✓ SOC2 Type II and ISO27001 certified
✓ Proven experience with similar-scale migrations (100+ apps)
✓ 24/7 support capability during transition period

TIMELINE:
- March 30, 2026: RFP responses due
- April 7, 2026: Shortlist notifications
- April 15-20, 2026: Vendor presentations
- April 30, 2026: Final selection
- May 1, 2026: Project kickoff
- November 1, 2026: Target completion (6 months)

SUCCESS METRICS:
- 99.9% uptime post-migration
- Zero data loss during transition
- Team productivity recovered within 2 weeks
- 20-30% cost savings vs. on-premises
- Ability to release new features weekly (vs. quarterly)

BUDGET RANGE: $400K - $600K`;

export default function CreateProject() {
  const router = useRouter();
  const [clientName, setClientName] = useState("");
  const [vertical, setVertical] = useState("Technology");
  const [rfpText, setRfpText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUseDemoRFP = () => {
    setClientName("Acme Corporation");
    setVertical("Technology");
    setRfpText(DEMO_RFP);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!clientName || !rfpText) {
      setError("Please fill in all required fields");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/project/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName,
          vertical,
          rfpContent: rfpText,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create project");
      }

      const { projectId } = await response.json();

      // Save project metadata to localStorage for persistence
      saveProjectMetadata(projectId, {
        clientName,
        vertical,
        createdAt: new Date().toISOString(),
      });

      router.push(`/project/${projectId}/edit-enhanced`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error creating project");
    } finally {
      setLoading(false);
    }
  };

  const VERTICALS = [
    "Technology",
    "Finance",
    "Healthcare",
    "Retail",
    "Manufacturing",
    "Education",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                📋 Create New RFP Project
              </h1>
              <p className="text-gray-600 mt-1">Start crafting your proposal</p>
            </div>
            <Link
              href="/"
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-lg transition"
            >
              ← Back
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-8">
          <div className="space-y-6">
            {/* Client Name */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">
                Client Name *
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g., Acme Corporation"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Vertical */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">
                Industry Vertical *
              </label>
              <select
                value={vertical}
                onChange={(e) => setVertical(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                {VERTICALS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            {/* RFP Content */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">
                RFP Content *
              </label>
              <textarea
                value={rfpText}
                onChange={(e) => setRfpText(e.target.value)}
                placeholder="Paste the RFP details here..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                style={{ height: "400px" }}
                required
              />
              <button
                type="button"
                onClick={handleUseDemoRFP}
                className="mt-2 text-sm text-blue-600 hover:text-blue-700 underline"
              >
                📝 Load Demo RFP
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-900">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded-lg transition"
            >
              {loading ? "Creating Project..." : "🚀 Create Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
