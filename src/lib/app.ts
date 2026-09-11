import * as env from "astro:env/server";
import { MetricsDb } from "./metricsDb";

type Env = Omit<typeof env, "getSecret">;

export class App {
  readonly env: Env;
  // readonly db: Db;
  readonly metricsDb: MetricsDb;

  constructor(_env: Env) {
    this.env = _env;
    // TODO: consider making this not built if webvitals is false
    this.metricsDb = new MetricsDb(_env.METRICS_DB_URL);
  }

  close() {
    // this.db.close();
    this.metricsDb.close();
  }
}
