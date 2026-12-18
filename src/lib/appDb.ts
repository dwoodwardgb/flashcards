import { drizzle } from "drizzle-orm/node-sqlite";
import { sql } from "drizzle-orm";
import { relations } from "../db/main/relations";

export class AppDb {
  db;

  constructor(url: string) {
    this.db = drizzle(url, { relations });
    this.db.run(sql`PRAGMA foreign_keys = ON;`);
    this.db.run(sql`PRAGMA journal_mode = WAL;`);
    this.db.run(sql`PRAGMA synchronous = NORMAL;`);
    this.db.run(sql`PRAGMA busy_timeout = 5000;`);
  }

  close() {
    this.db.$client.close();
  }
}
