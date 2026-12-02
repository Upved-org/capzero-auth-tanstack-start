import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/refresh")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { authRoute } = await import("capzero-auth-express");
        return authRoute(request);
      },
    },
  },
});
