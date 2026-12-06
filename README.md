# CapZero Auth for TanStack Start

The account loader calls a request-scoped server function. Server routes handle the auth redirects and check every API request. No identity tokens or server credentials are serialized into the page.

[Open the CapZero Auth quickstart](https://docs.capzero.ai/auth/web-quickstarts/#tanstack-start)

1. Install Node.js 24 or later and run `npm ci`.
2. Open **Auth → Developer → Application settings** and register a **Development** application. Use `https://localhost:3000/callback`, `https://localhost:3000/signed-out` and `https://localhost:3000/api/me`. Copy `.env.example` to `.env` and enter the issuer, client ID and API resource.
3. Confirm the resource-server credential in the workspace with MFA. Put its ID and value in the server environment only. In **Users → All users**, invite an inbox you control.
4. Put a trusted development TLS proxy at https://localhost:3000 forwarding to the loopback server on port 3100. Preserve the browser Origin header. Run `npm run dev`.
5. Open `https://localhost:3000`, select **Sign in**, enter the code and call the protected API. **Refresh session** rotates the grant. **Sign out** revokes it. Revocation denies the next protected request. Use the sign-in button on the denied account page to authorize again in the same browser. When the issuer is unavailable, retry after it recovers.

Production needs its own CapZero registration, verified account and sender domains, server credential, and HTTPS front end. Keep cookies, authorization headers and callback query strings out of server logs. The sample API stores opaque sessions in SQLite on a single persistent Node instance. For multiple instances, share a transactional store. The server helper comes from the [public Express integration](https://github.com/Upved-org/capzero-auth-express) at the revision pinned in the lockfile.

`npm test` checks access refusals with synthetic settings. `npm run build` builds the application.

## Local HTTPS proxy

With Caddy installed, save these lines as a local Caddyfile and run `caddy run` alongside the framework process. On first use, trust Caddy's local certificate authority in your development browser.

```caddyfile
https://localhost:3000 {
  tls internal
  reverse_proxy 127.0.0.1:3100
}
```

## Add to an existing application

Add the callback, login, logout, refresh and API file routes from src/routes to your project. Use the account route’s server function from its loader and keep the credential in the server environment. Generate the route tree with your existing Start build.
