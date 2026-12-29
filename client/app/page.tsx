
import {
  FileText,
  MessageSquare,
  Plus,
  Upload,
  Sparkles,
  ArrowUp,
  PanelLeft,
} from "lucide-react";
import Link from "next/link";
import ChatPage from "./chat/page";

export default function Home() {
  return (
    <main className="flex min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-slate-200 bg-white md:flex">
        <div className="flex h-16 items-center gap-2 border-b border-slate-100 px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-600 text-white">
            <Sparkles size={19} />
          </div>
          <span className="text-lg font-bold tracking-tight">
            Knowledge<span className="text-cyan-600">AI</span>
          </span>
        </div>

        <div className="p-4">
          <Link href="./chat" className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700">
            <Plus size={18} />
            New conversation
          </Link>

          <nav className="mt-7 space-y-2">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Workspace
            </p>

            <a className="flex items-center gap-3 rounded-lg bg-cyan-50 px-3 py-2.5 text-sm font-medium text-cyan-700">
              <MessageSquare size={18} />
              AI Assistant
            </a>

            <Link
  href="/documents"
  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50"
>
  <FileText size={18} />
  My Documents
</Link>
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-100 p-4">
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-sm font-semibold">Your knowledge space</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Upload documents and explore their contents with AI.
            </p>
          </div>
        </div>
      </aside>

      {/* Main workspace */}
      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">
          <div className="flex items-center gap-3">
            <button
              aria-label="Open sidebar"
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden"
            >
              <PanelLeft size={20} />
            </button>
            <div>
              <h1 className="text-sm font-semibold">AI Assistant</h1>
              <p className="text-xs text-slate-500">
                Your personal knowledge workspace
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-emerald-700">
              Workspace ready
            </span>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 py-12 md:px-8">
          <div className="flex flex-1 flex-col items-center justify-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700">
              <Sparkles size={30} />
            </div>

            <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Your knowledge, <span className="text-cyan-600">connected.</span>
            </h2>

            <p className="mt-4 max-w-xl text-center text-sm leading-7 text-slate-500 md:text-base">
              Upload your documents, ask questions, and discover insights
              through AI-powered conversations grounded in your own content.
            </p>

            <div className="mt-10 grid w-full max-w-2xl gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-cyan-300">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                  <Upload size={20} />
                </div>
                <h3 className="font-semibold">Upload documents</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Add PDFs, Word documents, and text files to your knowledge
                  library.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-cyan-300">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                  <MessageSquare size={20} />
                </div>
                <h3 className="font-semibold">Ask your documents</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Get answers based on your uploaded content, with relevant
                  source references.
                </p>
              </div>
            </div>
          </div>

          {/* Chat input - UI only for now */}
          <div className="mt-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-100">
              <textarea
                rows={2}
                placeholder="Ask anything about your documents..."
                className="w-full resize-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-slate-400"
              />

              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 transition hover:bg-slate-50">
                  <Upload size={16} />
                  Add documents
                </button>

                <button
                  aria-label="Send question"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-600 text-white transition hover:bg-cyan-700"
                >
                  <ArrowUp size={18} />
                </button>
              </div>
            </div>

            <p className="mt-3 text-center text-xs text-slate-400">
              AI-generated answers should always be checked against their
              cited sources.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
