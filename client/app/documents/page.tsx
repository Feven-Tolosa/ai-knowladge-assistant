
"use client";

import { useRef, useState } from "react";
import {
  ArrowLeft,
  FileText,
  File,
  FileUp,
  Search,
  Trash2,
  UploadCloud,
  CheckCircle2,
  Clock,
  X,
} from "lucide-react";
import Link from "next/link";

type DocumentItem = {
  id: string;
  name: string;
  size: number;
  type: string;
  status: "Ready" | "Processing";
};

export default function DocumentsPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [search, setSearch] = useState("");
  const [dragging, setDragging] = useState(false);

  function addFiles(files: FileList | File[]) {
    const allowed = [".pdf", ".docx", ".txt"];

    const selected = Array.from(files).filter((file) =>
      allowed.some((extension) =>
        file.name.toLowerCase().endsWith(extension)
      )
    );

    const newDocuments = selected.map((file) => ({
      id: crypto.randomUUID(),
      name: file.name,
      size: file.size,
      type: file.name.split(".").pop()?.toUpperCase() ?? "FILE",
      status: "Ready" as const,
    }));

    setDocuments((previous) => [...previous, ...newDocuments]);
  }

  function formatSize(bytes: number) {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  const filteredDocuments = documents.filter((document) =>
    document.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-900">
      <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-10">
        <Link href="/" className="flex items-center gap-2 text-sm text-slate-500 hover:text-cyan-700">
          <ArrowLeft size={18} />
          Back to Assistant
        </Link>
        <span className="text-sm font-semibold">Document Library</span>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-10 md:px-8">
        <div className="mb-8">
          <p className="text-sm font-medium text-cyan-700">YOUR WORKSPACE</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            My Documents
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage the documents your AI assistant uses to answer questions.
          </p>
        </div>

        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            addFiles(event.dataTransfer.files);
          }}
          onClick={() => fileInputRef.current?.click()}
          className={`cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition ${
            dragging
              ? "border-cyan-500 bg-cyan-50"
              : "border-slate-300 bg-white hover:border-cyan-400 hover:bg-cyan-50/30"
          }`}
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
            <UploadCloud size={27} />
          </div>
          <h2 className="mt-4 font-semibold">Upload your documents</h2>
          <p className="mt-2 text-sm text-slate-500">
            Drag and drop files here, or click to browse.
          </p>
          <p className="mt-3 text-xs text-slate-400">
            Supported formats: PDF, DOCX, TXT
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.docx,.txt"
            multiple
            className="hidden"
            onChange={(event) => {
              if (event.target.files) addFiles(event.target.files);
              event.target.value = "";
            }}
          />
        </div>

        <div className="mt-10">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold">Your library</h2>
              <p className="mt-1 text-sm text-slate-500">
                {documents.length} document(s)
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
              <Search size={17} className="text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search documents..."
                className="w-full bg-transparent text-sm outline-none sm:w-48"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {filteredDocuments.length === 0 ? (
              <div className="px-5 py-14 text-center">
                <FileUp size={30} className="mx-auto text-slate-300" />
                <p className="mt-3 text-sm font-medium text-slate-600">
                  {documents.length === 0
                    ? "Your document library is empty"
                    : "No matching documents"}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {documents.length === 0
                    ? "Upload a document to get started."
                    : "Try a different search."}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredDocuments.map((document) => (
                  <div
                    key={document.id}
                    className="flex items-center justify-between gap-3 px-5 py-4"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                        {document.type === "PDF" ? (
                          <FileText size={20} />
                        ) : (
                          <File size={20} />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {document.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {document.type} · {formatSize(document.size)}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="hidden items-center gap-1 text-xs text-emerald-600 sm:flex">
                        <CheckCircle2 size={15} />
                        Ready
                      </span>
                      <button
                        aria-label={`Remove ${document.name}`}
                        onClick={() =>
                          setDocuments((previous) =>
                            previous.filter((item) => item.id !== document.id)
                          )
                        }
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
