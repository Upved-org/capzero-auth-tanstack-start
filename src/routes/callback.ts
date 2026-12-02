import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/callback")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { authRoute } = await import("capzero-auth-express");
        return authRoute(request);
      },
    },
  },
});
