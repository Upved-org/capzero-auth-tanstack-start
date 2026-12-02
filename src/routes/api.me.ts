import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/api/me")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { protectedApi } = await import("capzero-auth-express");
        return protectedApi(request);
      },
    },
  },
});
