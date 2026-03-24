import { useState, useEffect } from "react";
import Link from "next/link";

interface Template {
  id: string;
  name: string;
  vertical: string;
  filename?: string;
}

export default function TrainingModule() {
  const [activeTab, setActiveTab] = useState<"upload" | "library">("upload");
  const [vertical, setVertical] = useState("technology");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isLoadingTemplates, setIsLoadingTemplates] = useState(false);

  const VERTICALS = [
    "technology",
    "finance",
    "healthcare",
    "retail",
    "manufacturing",
    "education",
  ];

  useEffect(() => {
    loadTemplates();
  }, [vertical]);

  const loadTemplates = async () => {
    setIsLoadingTemplates(true);
    try {
      const response = await fetch(
        `/api/training/templates?vertical=${vertical}`
      );
      if (response.ok) {
        const data = await response.json();
        setTemplates(data.templates || []);
      }
    } catch (error) {
      console.error("Failed to load templates:", error);
    } finally {
      setIsLoadingTemplates(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (max 500KB)
      if (file.size > 500 * 1024) {
        setUploadMessage({
          type: "error",
          text: "File is too large (max 500KB). Please select a smaller file.",
        });
        setSelectedFile(null);
        return;
      }
      setSelectedFile(file);
      setUploadMessage(null);
    }
  };

  const handleFileUpload = async () => {
    if (!selectedFile) {
      setUploadMessage({
        type: "error",
        text: "Please select a file first",
      });
      return;
    }

    setIsUploading(true);
    try {
      const response = await fetch("/api/training/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          vertical,
          filename: selectedFile.name,
          fileSize: selectedFile.size,
          fileType: selectedFile.type || "Document",
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setUploadMessage({
          type: "success",
          text: `✅ ${data.message}`,
        });
        setSelectedFile(null);
        // Reset file input
        const fileInput = document.querySelector(
          'input[type="file"]'
        ) as HTMLInputElement;
        if (fileInput) fileInput.value = "";
        // Reload templates
        loadTemplates();
      } else {
        setUploadMessage({
          type: "error",
          text: `❌ ${data.message || data.error}`,
        });
      }
    } catch (error) {
      console.error("Upload error:", error);
      setUploadMessage({
        type: "error",
        text: "Failed to upload file. Please try again.",
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                📚 Training Module
              </h1>
              <p className="text-sm text-gray-600">
                Upload and manage training materials
              </p>
            </div>
            <Link
              href="/"
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-lg transition"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab("upload")}
              className={`py-4 px-4 font-medium border-b-2 transition ${
                activeTab === "upload"
                  ? "border-blue-600 text-blue-600 bg-blue-50"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              📤 Upload Materials
            </button>
            <button
              onClick={() => setActiveTab("library")}
              className={`py-4 px-4 font-medium border-b-2 transition ${
                activeTab === "library"
                  ? "border-blue-600 text-blue-600 bg-blue-50"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              📚 Template Library
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {activeTab === "upload" ? (
          <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Upload Training Materials
            </h2>

            {/* Vertical Selection */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-900 mb-3">
                Select Industry Vertical
              </label>
              <select
                value={vertical}
                onChange={(e) => setVertical(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                {VERTICALS.map((v) => (
                  <option key={v} value={v}>
                    {v.charAt(0).toUpperCase() + v.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* File Input */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-900 mb-3">
                Select File (Max 500KB)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition">
                <input
                  type="file"
                  onChange={handleFileSelect}
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt"
                  className="hidden"
                  id="file-input"
                />
                <label
                  htmlFor="file-input"
                  className="cursor-pointer block text-gray-600 hover:text-blue-600 transition"
                >
                  <div className="text-4xl mb-2">📎</div>
                  <div className="font-semibold">
                    Click to select or drag and drop
                  </div>
                  <div className="text-sm text-gray-500 mt-2">
                    PDF, Word, Excel, PowerPoint (Max 500KB)
                  </div>
                </label>
              </div>
              {selectedFile && (
                <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-900">
                    <strong>Selected:</strong> {selectedFile.name} (
                    {(selectedFile.size / 1024).toFixed(1)} KB)
                  </p>
                </div>
              )}
            </div>

            {/* Upload Button */}
            <button
              onClick={handleFileUpload}
              disabled={!selectedFile || isUploading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded-lg transition"
            >
              {isUploading ? "Uploading..." : "📤 Upload Material"}
            </button>

            {/* Messages */}
            {uploadMessage && (
              <div
                className={`mt-4 p-4 rounded-lg ${
                  uploadMessage.type === "success"
                    ? "bg-green-50 border border-green-200 text-green-900"
                    : "bg-red-50 border border-red-200 text-red-900"
                }`}
              >
                {uploadMessage.text}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Template Library - {vertical.toUpperCase()}
            </h2>

            {isLoadingTemplates ? (
              <div className="text-center py-8">
                <p className="text-gray-600">Loading templates...</p>
              </div>
            ) : templates.length === 0 ? (
              <div className="text-center py-8 bg-gray-50 rounded-lg">
                <p className="text-gray-600 mb-4">
                  No templates yet for {vertical}
                </p>
                <button
                  onClick={() => setActiveTab("upload")}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg"
                >
                  📤 Upload First Material
                </button>
              </div>
            ) : (
              <div className="grid gap-4">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                  >
                    <h3 className="font-bold text-gray-900">{template.name}</h3>
                    {template.filename && (
                      <p className="text-sm text-gray-600 mt-1">
                        File: {template.filename}
                      </p>
                    )}
                    <p className="text-xs text-gray-500 mt-2">
                      Vertical: {template.vertical}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
