import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import {
  getRequest,
  setResponseHeader,
  setResponseStatus,
} from "@tanstack/react-start/server";
const getCustomer = createServerFn({ method: "GET" }).handler(async () => {
  const { sessionIdentity } = await import("capzero-auth-express");
  setResponseHeader("cache-control", "private, no-store");
  const result = await sessionIdentity(getRequest());
  if (!result) setResponseStatus(401);
  return result;
});
export const Route = createFileRoute("/account")({
  loader: () => getCustomer(),
  component: Account,
});
function Account() {
  const customer = Route.useLoaderData();
  if (!customer)
    return (
      <main>
        <h1>Access denied</h1>
        <form method="post" action="/refresh">
          <button>Refresh session</button>
        </form>
        <form method="post" action="/login">
          <button>Sign in again</button>
        </form>
      </main>
    );
  return (
    <main>
      <h1>Your account</h1>
      <p>
        Signed in as <code>{customer.subject}</code>
      </p>
      <a href="/api/me">Call the protected API</a>
      <form method="post" action="/refresh">
        <button>Refresh session</button>
      </form>
      <form method="post" action="/logout">
        <button>Sign out</button>
      </form>
    </main>
  );
}
