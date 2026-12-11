import { defineWranglerConfig } from "wrangler/experimental-config";

export default defineWranglerConfig((_ctx) => ({
  assetsDirectory: "./_site",
}));
