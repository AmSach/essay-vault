"use client";

import { addComment } from "@/app/actions/comments";
import { useState } from "react";
import { Send, Loader2 } from "lucide-react";

export default function CommentForm({ essayId }: { essayId: string }) {
  const [content, setContent] = useState("");
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    
    setIsPending(true);
    try {
      await addComment(essayId, content);
      setContent("");
    } catch (err) {
      console.error(err);
      alert("Error adding comment.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-4">
      <input 
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Add to the queue..."
        className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
      />
      <button 
        disabled={isPending || !content.trim()}
        type="submit"
        className="bg-zinc-100 text-zinc-950 px-6 py-2 rounded-xl font-bold hover:bg-zinc-200 disabled:opacity-50 flex items-center gap-2 transition-all"
      >
        {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        Post
      </button>
    </form>
  );
}
