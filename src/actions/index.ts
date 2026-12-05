import { defineAction } from "astro:actions";
import { z } from "astro/zod";

export const server = {
  login: defineAction({
    input: z.object({
      email: z.string(),
      password: z.string(),
    }),
    accept: "form",
    handler: async ({ email, password }, context) => {
      const { betterAuth } = context.locals.app;
      const { headers, response } = await betterAuth.api.signInEmail({
        body: { email, password },
        headers: context.request.headers,
        returnHeaders: true,
      });

      const cookies = headers.getSetCookie();
      return { success: true, user: response.user, cookies };
    },
  }),
  signup: defineAction({
    input: z.object({
      email: z.string(),
      password: z.string(),
    }),
    accept: "form",
    handler: async ({ email, password }, context) => {
      const { betterAuth } = context.locals.app;
      try {
        const { headers, response } = await betterAuth.api.signUpEmail({
          body: { name: email, email, password },
          headers: context.request.headers,
          returnHeaders: true,
        });

        const cookies = headers.getSetCookie();
        return { success: true, user: response.user, cookies };
      } catch (e) {
        context.logger.info(JSON.stringify(e));
        throw e;
      }
    },
  }),
};
