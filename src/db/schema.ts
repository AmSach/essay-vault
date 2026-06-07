import { pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const profiles = pgTable("profiles", {
  userId: varchar("user_id", { length: 256 }).primaryKey(),
  username: varchar("username", { length: 256 }).notNull().unique(),
  bio: text("bio"),
  collegeChoice: varchar("college_choice", { length: 256 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const essays = pgTable("essays", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: varchar("user_id", { length: 256 }).notNull().references(() => profiles.userId),
  title: varchar("title", { length: 256 }).notNull(),
  content: text("content").notNull(),
  prompt: text("prompt"),
  college: varchar("college", { length: 256 }),
  status: varchar("status", { length: 50 }).default("published").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const comments = pgTable("comments", {
  id: uuid("id").primaryKey().defaultRandom(),
  essayId: uuid("essay_id").notNull().references(() => essays.id),
  userId: varchar("user_id", { length: 256 }).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const profileRelations = relations(profiles, ({ many }) => ({
  essays: many(essays),
}));

export const essayRelations = relations(essays, ({ one, many }) => ({
  profile: one(profiles, {
    fields: [essays.userId],
    references: [profiles.userId],
  }),
  comments: many(comments),
}));

export const commentRelations = relations(comments, ({ one }) => ({
  essay: one(essays, {
    fields: [comments.essayId],
    references: [essays.id],
  }),
}));
