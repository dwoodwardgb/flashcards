import { drizzle } from "drizzle-orm/node-sqlite";
import { sql } from "drizzle-orm";
import { webVitals } from "../db/metrics/schema";

// TODO: export the schema as a field
export class MetricsDb {
  db;
  selectMetrics;
  insertMetric;

  constructor(url: string) {
    this.db = drizzle(url);
    this.db.run(sql`PRAGMA foreign_keys = ON;`);
    this.db.run(sql`PRAGMA journal_mode = WAL;`);
    this.db.run(sql`PRAGMA synchronous = NORMAL;`);
    this.db.run(sql`PRAGMA busy_timeout = 5000;`);

    this.selectMetrics = this.db.select().from(webVitals).prepare();

    this.insertMetric = this.db
      .insert(webVitals)
      .values({
        _id: sql.placeholder("_id"),
        id: sql.placeholder("id"),
        name: sql.placeholder("name"),
        value: sql.placeholder("value"),
        delta: sql.placeholder("delta"),
        rating: sql.placeholder("rating"),
        navigation_type: sql.placeholder("navigation_type"),
      })
      .prepare();
  }
  close() {
    this.db.$client.close();
  }
}
