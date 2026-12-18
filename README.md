# Reticulum Pure Core Wiki

A complete, offline-ready specification of the **Reticulum Network Stack (RNS)** pure core. It provides the exact wire bytes, cryptographic lockboxes, packet layouts, 256-entry Stamp `TAB` lookup tables, and CLI utility protocols needed to build a 100% Python-compatible Reticulum node in **Rust**, **Go**, **Kotlin**, **C**, or **Zig** without needing an internet connection.

Every page starts with a simple, intuitive explanation followed by exact mathematical specifications, bitmasks, timing constants, and known-good test vectors.

---

## 🚀 How to Build Reticulum with an AI (Cursor, Claude, ChatGPT, Ollama)

If you are using an AI coding assistant to implement Reticulum from this wiki, copy and paste this exact prompt into your AI:

```text
Please read the specifications in `public/wiki/ai-start.html` first. 
Follow the strict dependency order:
1. `public/wiki/crypto/` (X25519, Ed25519, HKDF-SHA256, Token AES-256-CBC + HMAC)
2. `public/wiki/core/` (Identity, Destination, Packet, Transport, Link, Channel, Buffer, Resource, Stamps, Storage, Discovery)
3. Selected interfaces in `public/wiki/interfaces/`
4. Selected utilities in `public/wiki/utilities/utilities.html`

Verify every cryptographic primitive, packet hash, and stamp against `public/wiki/core/test-vectors.html` before running on live networks. Do not add any unrequested web interface or custom protocols. Keep pure RNS core only.
```

---

## 🛡️ Critical Ecosystem Compatibility Rules

To ensure your node interoperates seamlessly with the global Reticulum mesh without disrupting peers:

- **Strict 500-Byte MTU**: Standard Reticulum packets never exceed 500 bytes (`HW_MTU` defaults to 500B on radio links).
- **16-Byte Addresses**: Destination hashes and Transport IDs are strictly truncated to the first 16 bytes of their SHA-256 digests.
- **2% Bandwidth Announce Cap**: Outbound announces must respect the 2% duty cycle limit (`announce_cap = 0.02`) on all interfaces.
- **Hop Count Limit**: Packets exceeding `128` hops (`PATHFINDER_M`) must be dropped immediately.
- **Anonymous Link Handshakes**: Link requests default to implicit proofs (`use_implicit_proof = True`, 64 bytes) to keep initiators anonymous; the 3-byte MTU signalling suffix is stripped before computing `link_id`.
- **Double-Hashed IFAC**: Interface access codes are double-hashed (`SHA256(SHA256(netname) || SHA256(netkey))`) and stretched via HKDF with the fixed salt `adf54d882c9a9b80771eb4995d702d4a3e733391b2a0f53f416d9f907e55cff8`.

---

## 🌐 Deploying to GitHub Pages

This repository is already configured with an automated GitHub Actions deployment workflow (`.github/workflows/deploy.yml`):

1. **Push your code to GitHub**:
   Push this repository to the `main` (or `master`) branch.
2. **Enable GitHub Pages**:
   - In your repository, go to **Settings** → **Pages**.
   - Under **Build and deployment** → **Source**, select **GitHub Actions**.
3. **Automatic Deployment**:
   - The workflow runs automatically on every push, compiling the React app and copying all 32 standalone static documentation pages to GitHub Pages.
   - Your live site will be accessible at:  
     `https://<your-username>.github.io/<repo-name>/`
   - Direct standalone HTML documentation is accessible at:  
     `https://<your-username>.github.io/<repo-name>/wiki/`

---

## 📁 Repository Directory Structure

```text
├── public/
│   └── wiki/
│       ├── index.html               # Static documentation index with persistent sidebar
│       ├── ai-start.html            # Mandatory AI builder interview & roadmap
│       ├── core/                    # 14 core engine & protocol specifications
│       │   ├── reticulum.html       # Daemon configuration & Shared Instance IPC (ports 37428/37429)
│       │   ├── identity.html        # Keypairs, ratchet derivation & announce verification
│       │   ├── packet.html          # HEADER_1 (19B) and HEADER_2 (35B) wire layouts
│       │   ├── transport.html       # Path tables, packet routing & IFAC masking
│       │   ├── link.html            # 3-packet ECDH handshake & encrypted tunnels
│       │   ├── stamps.html          # Proof-of-work math & 256-entry TAB constants
│       │   ├── test-vectors.html    # Deterministic check vectors for bit-for-bit parity
│       │   └── ...
│       ├── crypto/                  # 4 cryptographic primitives
│       │   ├── x25519.html          # Curve25519 ECDH key agreement
│       │   ├── ed25519.html         # RFC 8032 digital signatures
│       │   ├── hkdf-sha256.html     # Key derivation & hash truncation
│       │   └── token-aes-hmac.html  # Trimmed 48B-overhead authenticated encryption
│       ├── interfaces/              # 10 official transport drivers
│       │   ├── interface-base.html  # Universal contract, 7 modes & burst rate limits
│       │   ├── rnode.html           # LoRa radio KISS protocol & multi-channel commands
│       │   ├── auto.html            # IPv6 link-local zero-config discovery
│       │   ├── tcp.html             # HDLC/KISS internet bridge
│       │   ├── backbone.html        # Non-blocking 1 MB MTU WAN relay hub
│       │   └── ...
│       └── utilities/
│           └── utilities.html       # All 12 CLI tools (rnsd, rnstatus, rnpath, rncp, rnsh, etc.)
├── src/                             # Interactive React Hub (Explainer & Spec Reader)
└── .github/workflows/deploy.yml     # Automated GitHub Pages CI/CD workflow
```

---

## 💻 Local Development & Verification

Install dependencies and start the local development preview:

```bash
npm install
npm run dev
```

Build the production distribution:

```bash
npm run build
```

The output in `dist/` is completely self-contained and ready to host on any static web server, GitHub Pages, Cloudflare Pages, or an offline flash drive.
