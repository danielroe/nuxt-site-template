# Nuxt Site Template

A starting point for a Nuxt site, with linting, type checking, unit/component tests (Vitest), browser tests (Playwright) and OG images already configured. It runs on Node 26 and the Nuxt 5 nightly.

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

```bash
pnpm install
cp .env.example .env # then fill in NUXT_APP_SECRET
```

`NUXT_APP_SECRET` signs OG image URLs. Development generates a throwaway secret, but a production build does not, so OG image requests return a 500 until it is set. Generate one with `openssl rand -base64 32`.

## Development

Start the development server on `http://localhost:3000`:

```bash
pnpm dev
```

## Testing

```bash
pnpm lint          # eslint
pnpm test:types    # vue-tsc
pnpm test:unit     # vitest, node environment
pnpm test:nuxt     # vitest, nuxt environment in a browser
pnpm test:browser  # playwright
```

`test:nuxt` and `test:browser` drive a real Chromium, so install it once with `pnpm exec playwright install chromium chromium-headless-shell`.

Browser snapshots were generated on Linux, so they are only asserted in CI and inside the Playwright container. To update them locally, run:

```bash
pnpm test:browser:update
```

## Production

```bash
pnpm build     # build for production
pnpm generate  # prerender to .output/public, including HTML validation
pnpm preview   # preview the production build locally
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Before deploying

- Set the real site URL in `nuxt.config.ts` (`site.url`). It is used for absolute `og:image` URLs, and `example.com` is a placeholder.
- Replace `public/robots.txt` and the OG image component in `app/components/OgImage/Site.takumi.vue`, which is selected with `defineOgImage('SiteTakumi', ...)`.
