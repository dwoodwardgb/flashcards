import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => {
  return {
    user: {
      phrases: r.many.phrase({
        from: r.user.id,
        to: r.phrase.userId,
      }),
    },
    phrase: {
      usesr: r.one.user({
        from: r.phrase.userId,
        to: r.user.id,
        optional: false,
      }),
    },
  };
});
