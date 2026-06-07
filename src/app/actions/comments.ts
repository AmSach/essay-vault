"use server";

import { db } from "@/db";
import { comments } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function addComment(essayId: string, content: string) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  await db.insert(comments).values({
    essayId,
    userId,
    content,
  });

  revalidatePath(`/essays/${essayId}`);
  return { success: true };
}
