import { sqliteTable, text, real } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const webVitals = sqliteTable("web_vitals", {
  _id: text().primaryKey(),
  id: text().notNull(),
  name: text().notNull(),
  value: real().notNull(),
  delta: real().notNull(),
  rating: text(),
  navigation_type: text(),
  created_at: text()
    .notNull()
    .default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`),
});

export type WebVital = typeof webVitals.$inferSelect;
export type NewWebVital = typeof webVitals.$inferInsert;
