"use client";

import { createEssay } from "@/app/actions/essays";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Send } from "lucide-react";

export default function WritePage() {
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsPending(true);
    const formData = new FormData(e.currentTarget);
    try {
      await createEssay(formData);
      router.push("/");
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Check console.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Share your masterpiece</h1>
        <p className="text-zinc-400">Your essays deserve to be seen. Publish them here for the world to read.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4 bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500">College Name</label>
              <input 
                name="college" 
                placeholder="e.g. Stanford, MIT"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Essay Title</label>
              <input 
                name="title" 
                required
                placeholder="The story of my life..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500">The Prompt</label>
            <textarea 
              name="prompt" 
              placeholder="What was the question they asked?"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 h-20 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Content</label>
            <textarea 
              name="content" 
              required
              placeholder="Write or paste your essay here..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 min-h-[400px] focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all leading-relaxed"
            />
          </div>
        </div>

        <button 
          disabled={isPending}
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-900/20"
        >
          {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          Publish Essay
        </button>
      </form>
    </div>
  );
}
