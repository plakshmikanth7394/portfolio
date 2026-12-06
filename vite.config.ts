// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages serves a project site from https://<user>.github.io/<repo>/, so asset
// URLs and TanStack Router's basepath must both carry that prefix. The Pages workflow
// sets DEPLOY_TARGET; nothing here applies to a Lovable build, which leaves both unset.
const deployTarget = process.env["DEPLOY_TARGET"];
const isGithubPages = deployTarget === "github-pages";

function pagesBasePath(): string {
  const explicit = process.env["DEPLOY_BASE_PATH"];
  if (explicit) return explicit;
  // GITHUB_REPOSITORY is "owner/name" in Actions. A user/org site (name ends in
  // .github.io) is served from the domain root, so it needs no prefix.
  const repo = process.env["GITHUB_REPOSITORY"]?.split("/")[1];
  if (!repo || repo.endsWith(".github.io")) return "/";
  return `/${repo}/`;
}

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(isGithubPages ? { prerender: { enabled: true } } : {}),
  },
  ...(isGithubPages
    ? { vite: { base: pagesBasePath() } }
    : {}),
});
