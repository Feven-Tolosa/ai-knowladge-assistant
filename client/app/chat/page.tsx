
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUp,
  Bot,
  User,
  FileText,
  Plus,
  Sparkles,
  Copy,
  ThumbsUp,
  ThumbsDown,
  PanelLeft,
} from "lucide-react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
};

const STORAGE_KEY = "knowledge-ai-chat-messages";

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Message[];
        if (Array.isArray(parsed)) setMessages(parsed);
      }
    } catch {
      // Ignore invalid stored data.
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage errors.
    }
  }, [messages]);

  function sendMessage() {
    const question = input.trim();

    if (!question || loading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: question,
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setLoading(true);

    // Temporary response until FastAPI is connected.
    setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            "Your question has been received! Once the backend is connected, I'll search your uploaded documents and provide an answer supported by relevant sources.",
          sources: [],
        },
      ]);
      setLoading(false);
    }, 1000);
  }

  return (
    <main className="flex min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-slate-200 bg-white md:flex">
        <div className="flex h-16 items-center gap-2 border-b border-slate-100 px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-600 text-white">
            <Sparkles size={19} />
          </div>
          <span className="text-lg font-bold">
            Knowledge<span className="text-cyan-600">AI</span>
          </span>
        </div>

        <div className="p-4">
          <button
            onClick={() => {
              setMessages([]);
              try {
                localStorage.removeItem(STORAGE_KEY);
              } catch {
                // Ignore storage errors.
              }
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-600 px-4 py-3 text-sm font-semibold text-white hover:bg-cyan-700"
          >
            <Plus size={18} />
            New conversation
          </button>

          <nav className="mt-7 space-y-2">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Workspace
            </p>
            <Link
              href="/"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
            >
              <Bot size={18} />
              Assistant home
            </Link>
            <Link
              href="/documents"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
            >
              <FileText size={18} />
              My Documents
            </Link>
          </nav>
        </div>
      </aside>

      {/* Chat workspace */}
      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              aria-label="Back to home"
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            >
              <ArrowLeft size={19} />
            </Link>
            <div>
              <h1 className="text-sm font-semibold">AI Conversation</h1>
              <p className="text-xs text-slate-500">
                Ask questions about your knowledge
              </p>
            </div>
          </div>

          <span className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Assistant ready
          </span>
        </header>

        <div className="flex flex-1 flex-col">
          <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-5 py-8 md:px-8">
            {messages.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700">
                  <Sparkles size={30} />
                </div>
                <h2 className="mt-6 text-2xl font-bold">
                  What would you like to know?
                </h2>
                <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
                  Ask questions about your uploaded documents and explore
                  information from your personal knowledge library.
                </p>

                <div className="mt-8 grid w-full max-w-xl gap-3 sm:grid-cols-2">
                  {[
                    "Summarize my uploaded documents",
                    "Find the main topics",
                    "Explain a concept from my files",
                    "Compare information across documents",
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setInput(suggestion)}
                      className="rounded-xl border border-slate-200 bg-white p-4 text-left text-sm text-slate-600 transition hover:border-cyan-300 hover:bg-cyan-50/40"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-7">
                {messages.map((message) => (
                  <div key={message.id} className="flex gap-3">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        message.role === "assistant"
                          ? "bg-cyan-100 text-cyan-700"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {message.role === "assistant" ? (
                        <Bot size={19} />
                      ) : (
                        <User size={19} />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="mb-2 text-sm font-semibold">
                        {message.role === "assistant" ? "Knowledge AI" : "You"}
                      </p>
                      <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600">
                        {message.content}
                      </p>

                      {message.sources && message.sources.length > 0 && (
                        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
                          <p className="mb-2 text-xs font-semibold text-slate-500">
                            SOURCES
                          </p>
                          {message.sources.map((source) => (
                            <p key={source} className="text-sm text-cyan-700">
                              {source}
                            </p>
                          ))}
                        </div>
                      )}

                      {message.role === "assistant" && (
                        <div className="mt-3 flex gap-2">
                          <button
                            aria-label="Copy answer"
                            onClick={() =>
                              void navigator.clipboard.writeText(message.content)
                            }
                            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                          >
                            <Copy size={16} />
                          </button>
                          <button
                            aria-label="Good answer"
                            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                          >
                            <ThumbsUp size={16} />
                          </button>
                          <button
                            aria-label="Poor answer"
                            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                          >
                            <ThumbsDown size={16} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex items-center gap-3 text-sm text-slate-500">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                      <Bot size={19} />
                    </div>
                    Preparing response...
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="sticky bottom-0 bg-[#f8fafc] px-5 pb-6 pt-3 md:px-8">
            <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-3 shadow-sm focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-100">
              <textarea
                rows={2}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask anything about your documents..."
                className="w-full resize-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-slate-400"
              />

              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <Link
                  href="/documents"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 hover:bg-slate-50"
                >
                  <FileText size={16} />
                  Documents
                </Link>

                <button
                  onClick={sendMessage}
                  disabled={!input.trim() || loading}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-600 text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowUp size={18} />
                </button>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-slate-400">
              AI responses will be grounded in your uploaded documents.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
