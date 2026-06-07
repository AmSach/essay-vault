"use server";

import { db } from "@/db";
import { essays, profiles } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { eq, desc } from "drizzle-orm";

export async function createEssay(formData: FormData) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const prompt = formData.get("prompt") as string;
  const college = formData.get("college") as string;

  // Ensure profile exists or create a stub (real app would sync via webhook)
  const existingProfile = await db.query.profiles.findFirst({
    where: eq(profiles.userId, userId),
  });

  if (!existingProfile) {
    await db.insert(profiles).values({
      userId,
      username: `user_${userId.slice(-6)}`,
    });
  }

  await db.insert(essays).values({
    userId,
    title,
    content,
    prompt,
    college,
  });

  revalidatePath("/");
  return { success: true };
}

export async function getEssays() {
  return await db.query.essays.findMany({
    orderBy: [desc(essays.createdAt)],
    with: {
      profile: true,
    },
  });
}
