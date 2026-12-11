import { bindings, defineConfig } from "cf/config";

export default defineConfig((ctx) => {
  const env = ctx.isPreview ? "preview" : "production";

  return {
    worker: {
      name: "antklim-com",
      compatibilityDate: "2026-12-10",
      env: {
        ENVIRONMENT: bindings.text(env),
      },
      assets: {
        notFoundHandling: "404-page",
      },
    },
  };
});
