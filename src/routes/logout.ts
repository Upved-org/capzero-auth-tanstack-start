import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/logout")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { authRoute } = await import("capzero-auth-express");
        return authRoute(request);
      },
    },
  },
});
