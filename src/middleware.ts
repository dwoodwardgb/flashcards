import { defineMiddleware } from "astro:middleware";
import * as env from "astro:env/server";
import type { User, Session } from "better-auth";
import { App } from "./lib/app";

type UserInfo = {
  user: User | null;
  session: Session | null;
};

declare global {
  namespace App {
    interface Locals {
      isDark: boolean;
      isLoggedIn: boolean;
      app: App;
      _usr: UserInfo | undefined;
      getUser: () => Promise<UserInfo>;
    }
  }
}

declare global {
  var __app: App | undefined;
}

if (globalThis.__app) {
  globalThis.__app.close();
  (globalThis.__app as any) = undefined;
}
globalThis.__app = new App(env);

// TODO: auth guards
export const onRequest = defineMiddleware(async (context, next) => {
  const app = globalThis.__app!;

  // better auth handlers
  if (context.url.pathname.startsWith("/api/auth/")) {
    return app.betterAuth.handler(context.request);
  }

  context.locals.getUser = async () => {
    if (context.locals._usr) {
      return context.locals._usr;
    }
    const data = await app.betterAuth.api.getSession({
      headers: context.request.headers,
    });
    if (data) {
      context.locals._usr = { user: data.user, session: data.session };
    } else {
      context.locals._usr = { user: null, session: null };
    }
    return context.locals._usr;
  };

  // setting astro locals
  context.locals.app = app;
  context.locals.isLoggedIn = context.cookies.has("better-auth.session_token");

  context.locals.isDark =
    context.request.headers.get("Sec-CH-Prefers-Color-Scheme") === "dark";

  // NOTE: this forces the session to exist
  context.session?.set("foo", "bar");

  const response = await next();

  if (response.headers.get("Content-Type") === "text/html") {
    response.headers.set("Accept-CH", "Sec-CH-Prefers-Color-Scheme");
  }

  return response;
});
