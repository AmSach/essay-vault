import { getEssays } from "@/app/actions/essays";
import Link from "next/link";
import { Clock, GraduationCap, Quote } from "lucide-react";

export default async function Home() {
  const essaysList = await getEssays();

  return (
    <div className="space-y-12">
      <section className="text-center space-y-4">
        <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          The Vault of Ambition
        </h1>
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
          Every great future starts with a story. Browse the essays that paved the way (or got wasted).
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {essaysList.map((essay: any) => (
          <Link 
            key={essay.id} 
            href={`/essays/${essay.id}`}
            className="group block p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl hover:border-blue-500/50 transition-all hover:shadow-2xl hover:shadow-blue-500/5"
          >
            <div className="flex flex-col h-full gap-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-medium text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full uppercase tracking-wider">
                  <GraduationCap className="w-3.5 h-3.5" />
                  {essay.college || "General"}
                </span>
                <span className="flex items-center gap-1 text-xs text-zinc-500">
                  <Clock className="w-3.5 h-3.5" />
                  {new Date(essay.createdAt).toLocaleDateString()}
                </span>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-xl font-bold group-hover:text-blue-400 transition-colors">
                  {essay.title}
                </h3>
                <p className="text-sm text-zinc-400 line-clamp-3 leading-relaxed">
                  {essay.content}
                </p>
              </div>

              {essay.prompt && (
                <div className="mt-auto pt-4 border-t border-zinc-800/50 flex items-start gap-2 italic text-xs text-zinc-500">
                  <Quote className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  <span className="line-clamp-2">Prompt: {essay.prompt}</span>
                </div>
              )}
              
              <div className="pt-2 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[10px] font-bold">
                  {essay.profile?.username?.[0]?.toUpperCase() || "U"}
                </div>
                <span className="text-xs text-zinc-400">@{essay.profile?.username || "anonymous"}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {essaysList.length === 0 && (
        <div className="text-center py-24 bg-zinc-900/20 rounded-3xl border border-dashed border-zinc-800">
          <p className="text-zinc-500">The vault is empty. Be the first to publish.</p>
          <Link href="/write" className="text-blue-500 hover:underline mt-2 inline-block">Start writing</Link>
        </div>
      )}
    </div>
  );
}
