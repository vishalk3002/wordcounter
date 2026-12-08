import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
// Replace this placeholder with your registered domain before deployment.
export default defineConfig({
  site: "https://quickwordcounttool.com",
  integrations: [sitemap()],
});
