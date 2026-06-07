import { db } from "@/db";
import { profiles, essays } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq, desc } from "drizzle-orm";
import Link from "next/link";
import { GraduationCap, MapPin, Calendar, Edit3 } from "lucide-react";

export default async function ProfilePage() {
  const { userId } = await auth();
  if (!userId) return null;

  const profile = await db.query.profiles.findFirst({
    where: eq(profiles.userId, userId),
  });

  const userEssays = await db.query.essays.findMany({
    where: eq(essays.userId, userId),
    orderBy: [desc(essays.createdAt)],
  });

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-5xl font-black text-white shadow-2xl shadow-blue-500/20">
          {profile?.username?.[0]?.toUpperCase() || "U"}
        </div>
        
        <div className="flex-1 space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-black tracking-tight">@{profile?.username || "anonymous"}</h1>
            <button className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-xl text-sm font-medium hover:bg-zinc-800 transition-colors">
              <Edit3 className="w-4 h-4" />
              Edit Profile
            </button>
          </div>
          
          <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl">
            {profile?.bio || "No bio yet. Tell us about your journey."}
          </p>

          <div className="flex flex-wrap gap-4 text-sm text-zinc-500">
            <span className="flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" />
              {profile?.collegeChoice || "Aspiring Student"}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              Joined {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : "Recently"}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-6 pt-12 border-t border-zinc-900">
        <h2 className="text-2xl font-bold tracking-tight">Your Published Essays</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {userEssays.map((essay: any) => (
            <Link 
              key={essay.id} 
              href={`/essays/${essay.id}`}
              className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl hover:border-blue-500/30 transition-all"
            >
              <h3 className="font-bold text-lg mb-2">{essay.title}</h3>
              <p className="text-sm text-zinc-400 line-clamp-2">{essay.content}</p>
            </Link>
          ))}
          {userEssays.length === 0 && (
            <div className="col-span-full py-12 text-center bg-zinc-900/10 rounded-2xl border border-dashed border-zinc-800">
              <p className="text-zinc-500">You haven't published any essays yet.</p>
              <Link href="/write" className="text-blue-500 text-sm hover:underline">Write your first one</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
