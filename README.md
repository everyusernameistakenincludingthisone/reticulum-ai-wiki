# Reticulum Pure Core Wiki

A complete, offline-ready, human-readable and AI-buildable specification wiki for the **Reticulum Network Stack (RNS)** pure core—written clearly enough for a 10-year-old while documenting every exact byte offset, bitmask, cryptographic lockbox, routing matrix, SQLite schema, 256-entry Stamp `TAB` lookup table, RNode Multi KISS opcode, CLI utility wire protocol, and known-good hex test vector.

## How to Use This Wiki with an AI Builder

Point any coding AI at **`public/wiki/ai-start.html`** (or live at `./wiki/ai-start.html` once deployed) before writing code:

1. The AI will ask which programming language you want (recommending **Rust** or **Go**, and supporting **Kotlin**, C, Zig, or others).
2. The AI will ask which network interfaces from `wiki/interfaces/` to build, whether Transport relay mode and strict Proof-of-Work Stamps should be enabled, and which CLI utilities from `wiki/utilities/` to include.
3. The AI builds phase-by-phase across `wiki/crypto/`, `wiki/core/`, selected `wiki/interfaces/`, and `wiki/utilities/`—verifying every primitive against **`wiki/core/test-vectors.html`** without needing internet access or copying code snippets.

## Repository Structure

- `public/wiki/index.html` — Static documentation root with persistent left folder sidebar (`wiki-nav.js`) and clickable folder breadcrumbs.
- `public/wiki/ai-start.html` — Mandatory AI onboarding interview and strict pure-core scope checklist.
- `public/wiki/core/` — 14 core engine specifications (`reticulum`, `identity`, `destination`, `packet`, `transport`, `link`, `channel`, `buffer`, `resource`, `stamps`, `storage`, `discovery`, `resolver`, `test-vectors`).
- `public/wiki/crypto/` — 4 cryptographic primitives (`x25519`, `ed25519`, `hkdf-sha256`, `token-aes-hmac`).
- `public/wiki/interfaces/` — Universal `interface-base` contract plus 10 pure RNS drivers (`local`, `auto`, `tcp`, `backbone`, `udp`, `rnode`, `serial-kiss`, `pipe`, `i2p`, `weave`).
- `public/wiki/utilities/utilities.html` — Specification and wire protocols for all 12 built-in RNS CLI tools (`rnsd`, `rnstatus`, `rnpath`, `rnprobe`, `rnid`, `rncp`, `rnx`, `rnsh`, `rngit`, `rnodeconf`, `rnpkg`, `rnir`).
- `src/` — Interactive React hub featuring the Overview animated explainer, AI Interview prompt builder, and Spec Reader.

## Deploying to GitHub Pages

This repository includes an automated GitHub Actions workflow (`.github/workflows/deploy.yml`) configured for subpath-safe relative builds (`base: './'` in `vite.config.ts`):

1. Push this repository to GitHub (`main` or `master` branch).
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push any commit (or run **Actions → Deploy Static Wiki to GitHub Pages → Run workflow**). Your live site will publish automatically at `https://<your-username>.github.io/<repo-name>/` (with standalone static docs directly reachable at `/wiki/`).

## Local Development

```bash
npm install
npm run dev
```

To generate a production static build in `dist/`:

```bash
npm run build
```
