
// @lovable.dev/vite-tanstack-config already includes the required plugins.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  // Use Vercel for self-hosted production deployments.
  // Lovable builds retain their own preset configuration.
  nitro: {
    preset: "node_server",
  },

  tanstackStart: {
    // Preserve the existing custom SSR server entry.
    server: { entry: "server" },
  },
});
