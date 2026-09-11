import { defineMiddleware } from "astro:middleware";
import * as env from "astro:env/server";
import { App } from "./lib/app";

declare global {
  namespace App {
    interface Locals {
      isDark: boolean;
      app: App;
    }
  }
}

declare global {
  var __app: App | undefined;
}

if (globalThis.__app) {
  globalThis.__app.close();
  globalThis.__app = undefined;
}
globalThis.__app = new App(env);

export const onRequest = defineMiddleware(async (context, next) => {
  context.locals.app = globalThis.__app!;

  context.locals.isDark =
    context.request.headers.get("Sec-CH-Prefers-Color-Scheme") === "dark";

  const response = await next();

  if (response.headers.get("Content-Type") === "text/html") {
    response.headers.set("Accept-CH", "Sec-CH-Prefers-Color-Scheme");
  }

  return response;
});
