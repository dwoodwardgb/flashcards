import type { APIRoute } from "astro";
import z from "zod";
import { webVitals } from "../../db/metrics/schema";

const newMetricSchema = z.object({
  _id: z.string().default(""),
  id: z.string(),
  name: z.string(),
  value: z.number(),
  delta: z.number(),
  rating: z.string().nullable().default(null),
  navigation_type: z.string().nullable().default(null),
});

export const POST: APIRoute = async ({ request, locals }) => {
  const {
    success,
    data: metric,
    error,
  } = newMetricSchema.safeParse(await request.json());

  if (!success) {
    return new Response(`Bad payload: ${error.message}`, { status: 400 });
  }

  // we add _id here, because it's the only way to make _id recaulculated on each insert (since the insert is preapred)
  // otherwise it gets cached by the first
  metric._id = crypto.randomUUID();

  locals.app.metricsDb.insertMetric.all(metric);

  return new Response(null, { status: 204 });
};
