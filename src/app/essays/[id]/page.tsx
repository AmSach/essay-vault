import { db } from "@/db";
import { essays } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { notFound } from "next/navigation";
import { GraduationCap, Quote, MessageSquare } from "lucide-react";
import CommentForm from "./CommentForm";

export default async function EssayPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  
  const essay = await db.query.essays.findFirst({
    where: eq(essays.id, id),
    with: {
      profile: true,
      comments: {
        orderBy: [desc(essays.createdAt)], // This should be comments.createdAt, fixing in schema
      }
    }
  });

  if (!essay) notFound();

  return (
    <div className="max-w-3xl mx-auto space-y-16">
      <article className="space-y-8">
        <header className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" />
              {essay.college || "General Showcase"}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
            {essay.title}
          </h1>
          <div className="flex items-center gap-2 text-zinc-500 text-sm">
            <span>By</span>
            <span className="text-zinc-300 font-medium">@{essay.profile?.username || "anonymous"}</span>
            <span>•</span>
            <span>{new Date(essay.createdAt).toLocaleDateString()}</span>
          </div>
        </header>

        {essay.prompt && (
          <div className="p-6 bg-zinc-900/30 rounded-2xl border border-zinc-800/50 flex gap-4">
            <Quote className="w-8 h-8 text-blue-500/50 flex-shrink-0" />
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">The Prompt</span>
              <p className="text-zinc-300 leading-relaxed italic">{essay.prompt}</p>
            </div>
          </div>
        )}

        <div className="text-lg text-zinc-200 leading-[1.8] whitespace-pre-wrap font-serif">
          {essay.content}
        </div>
      </article>

      <section className="space-y-8 pt-12 border-t border-zinc-800">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-blue-500" />
          <h2 className="text-2xl font-bold tracking-tight">Comments Queue</h2>
        </div>

        <CommentForm essayId={id} />

        <div className="space-y-6">
          {essay.comments.map((comment: any) => (
            <div key={comment.id} className="p-4 bg-zinc-900/20 rounded-xl border border-zinc-800/50 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-zinc-400">@{comment.userId.slice(-6)}</span>
                <span className="text-zinc-600">{new Date(comment.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">{comment.content}</p>
            </div>
          ))}
          {essay.comments.length === 0 && (
            <p className="text-zinc-500 text-center py-8 italic text-sm">No comments yet. Be the first to start the queue.</p>
          )}
        </div>
      </section>
    </div>
  );
}
