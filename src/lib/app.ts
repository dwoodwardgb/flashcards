import type * as env from "astro:env/server";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { AppDb } from "./appDb";
import * as appSchema from "../db/main/schema";
import { MetricsDb } from "./metricsDb";

type Env = Omit<typeof env, "getSecret">;

// NOTE: this is a factory so we can infer the return type of all the generics (see usage below). If it were inlined, we
// wouldn't be able to do this
function createAuth(db: AppDb) {
  return betterAuth({
    database: drizzleAdapter(db.db, {
      provider: "sqlite",
      schema: appSchema,
    }),
    emailAndPassword: {
      enabled: true,
    },
  });
}

export class App {
  readonly env: Env;
  readonly db: AppDb;
  readonly metricsDb: MetricsDb;
  readonly betterAuth: ReturnType<typeof createAuth>;

  constructor(_env: Env) {
    this.env = _env;
    this.db = new AppDb(_env.DB_URL);
    this.betterAuth = createAuth(this.db);

    // TODO: consider making this not built if webvitals is false, aka lazy
    this.metricsDb = new MetricsDb(_env.METRICS_DB_URL);
  }

  close() {
    this.db.close();
    this.metricsDb.close();
  }
}
