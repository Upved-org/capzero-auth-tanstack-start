import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/signed-out")({
  component: () => (
    <main>
      <h1>Customer sign-in</h1>
      <form method="post" action="/login">
        <button>Sign in</button>
      </form>
    </main>
  ),
});
