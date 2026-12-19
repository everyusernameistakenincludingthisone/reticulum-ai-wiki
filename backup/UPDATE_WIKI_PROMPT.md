# Prompt: Upgrade Reticulum Pure Core Wiki to the Latest Official Release

Use this prompt verbatim when asking any coding AI to bring this repository up to 100% byte-for-byte parity with a newer `markqvist/Reticulum` release.

---

## Copy-Paste AI Update Prompt

You are maintaining the **Reticulum Pure Core Wiki** repository. Your task is to audit the entire wiki (`public/wiki/**/*.html`, `src/data/wikiCatalog.ts`, `src/components/AnimatedExplainer.tsx`, `src/App.tsx`, and `backup/reticulum-pure-core-wiki.adoc`) against the **latest released version** of `markqvist/Reticulum` and update every file to 100% Python wire parity.

### 1. Fetch & Pin the Latest Upstream Reference Source
1. Shallow-clone `https://github.com/markqvist/Reticulum` (or fetch the latest tagged release on GitHub / PyPI `rns`) into `/tmp/Reticulum`.
2. Read `/tmp/Reticulum/RNS/_version.py` and `git log -n 10 --oneline` to record the exact target version `vX.Y.Z`.
3. Compare against the wiki's current baseline recorded in `public/wiki/ai-start.html` and `backup/reticulum-pure-core-wiki.adoc`. If `vX.Y.Z` matches, verify no drifted constants exist and report that the wiki is already current.

### 2. Exhaustive Diff & Parity Audit Against `/tmp/Reticulum/RNS/`
Inspect EVERY module below line-by-line (constants, byte offsets, bitmasks, config defaults, clamping bounds, msgpack integer keys, timers, queues, SQLite DDL, KISS/HDLC/SAM/WDLC opcodes, and CLI arguments):
- **Core Modules (`public/wiki/core/`):**
  - `reticulum.html` ← `RNS/Reticulum.py` (`[reticulum]`, `[stamps]`, `[filter]`, `[logging]` config keys, clamping rules, storage files, Shared Instance RPC methods & ports `37428`/`37429`)
  - `identity.html` ← `RNS/Identity.py` (`EXTHEADER`, `STAMPLENGTH`, `LRCOST`, `EXTPAYLOAD*`, key layout `[0..32]` X25519 + `[32..64]` Ed25519, `prove` implicit vs explicit rules, caches)
  - `destination.html` ← `RNS/Destination.py` (name hashing, `PR_TAG_WINDOW`, monotonic announce timebase, announce payload packing, ratchet count/interval, stamp/link cost caps)
  - `packet.html` ← `RNS/Packet.py` (`HEADER_1`/`HEADER_2`, Byte 0 flags, all `Context` opcodes, hashable stripping, `PacketReceipt.validate_proof`)
  - `transport.html` ← `RNS/Transport.py` (7-mode announce/path routing matrix, IFAC XOR transform, `InboundQueues` capacities, PR lengths & gate timeouts, tunnel synthesis, remote management RPC, blackhole publishing)
  - `link.html` ← `RNS/Link.py` (3-packet ECDH, 3B MTU signalling strip, cipher modes `0x00..0x07`, keepalive/stale timing, `LINKIDENTIFY`, RPC Request/Response)
  - `channel.html`, `buffer.html`, `resource.html` ← `RNS/Channel.py`, `RNS/Buffer.py`, `RNS/Resource.py` (6B envelope, `SMT_STREAM_DATA`, 16KB bz2 cap, 1MB-1 segments, 4B map hashes, HMU, windows, 3B metadata prefix)
  - `stamps.html` ← `RNS/Stamps.py` (exact 256-entry `TAB` array + SHA-256 `TAB_DIGEST`, `PRM_DIGEST`, fixed-point scaling, PR raw workblock vs Discovery SHA-256 workblock, keystamps, worker niceness/queues, `.dstamp` persistence)
  - `storage.html` ← `RNS/Storage.py` (exact SQLite tables/indexes/triggers, `AnnounceRateTable` binary layout, two-generation `PacketHashlist`)
  - `discovery.html` ← `RNS/Discovery.py` (msgpack tag keys, stamp validation, blackhole updater intervals, `AUTOCONNECT_MIN_V` & guard rules)
  - `resolver.html` ← `RNS/Resolver.py`
  - `test-vectors.html` ← Verify & expand deterministic hex test vectors against `/tmp/Reticulum` + `tests/*.py`!
- **Crypto (`public/wiki/crypto/`):** `X25519.py`, `Ed25519.py`, `HKDF.py`, `Hashes.py`, `Token.py` (trimmed 48B overhead, key split `HMAC[0..32] + AES[32..64]`).
- **Interfaces (`public/wiki/interfaces/`):** `Interface.py` (all universal `[interfaces]` keys, burst/egress defaults, 7 modes, IFAC math) + `LocalInterface.py`, `AutoInterface.py`, `TCPInterface.py`, `BackboneInterface.py`, `UDPInterface.py`, `RNodeInterface.py`, `RNodeMultiInterface.py`, `SerialInterface.py`, `KISSInterface.py`, `AX25KISSInterface.py`, `PipeInterface.py`, `I2PInterface.py`, `WeaveInterface.py` (note any newly added official interfaces in `RNS/Interfaces/` and add dedicated `.html` pages + `wiki-nav.js` & `wikiCatalog.ts` entries if upstream introduces new ones).
- **Utilities (`public/wiki/utilities/utilities.html`):** All CLI tools in `RNS/Utilities/` — exact flags, defaults, container formats, and wire RPC paths.
- **Separated Ecosystem Protocols & Tools (`public/wiki/ecosystem/` — keep strictly outside Pure RNS Core; open cross-client protocols only):**
  - `lxmf.html` ← `markqvist/LXMF` (baseline: `v1.3.2` — Paper `lxm://` + `lxma://` inside Delivery Methods, Propagation Node `lxmf.propagation` / `lxmd` inside LXMF)
  - `lxst.html` + `radio.html` ← `markqvist/LXST` (baseline: `v0.6.0`)
  - `rrc.html` ← `kc1awv/rrcd` (baseline: `v0.3.2`)
  - `nomadnet.html` ← `markqvist/NomadNet` (baseline: `v1.5.2`)
  - `retibbs.html` ← `kc1awv/RetiBBS` (baseline: commit `7c26d2c`)
  - `rns-filesync.html` ← `Quad4-Software/RNS-Filesync`
  - `telemetry-maps.html` ← Sideband `sense.py` + MeshChatX `telemetry_utils.py` + MBTiles / MQTT
  - `lrgp.html` ← `ratspeak/lrgp-py` & `ratspeak/lrgp-rs` (Spec `v0.4`)
  - `rch.html` ← `FreeTAKTeam/Reticulum-Community-Hub` (R3AKT mission/checklist/EAM/topic coordination over LXMF `0x09`)
  - `rnview.html` ← `markqvist/rnview` (standalone remote camera WebP RPC `/image`)
  - Do NOT duplicate `rnsh` or `rngit` (already documented in `utilities/utilities.html`), and do NOT add client-specific internals (e.g., MeshChatX-only WASM/Bergamot/wheel-repo/voicemail).
- **Separated Extended Non-Core Interfaces (`public/wiki/ext-interfaces/` — keep strictly outside Pure RNS Core; ONE dedicated page per independent interface):**
  - `yggdrasil.html`, `hotspot.html`, `wifi-join.html`, `wifi-aware.html`, `wifi-direct.html`, `nfc.html`, `satellite.html` ← `Quad4-Software/MeshChatX` (`v5.0.0`) + `yggdrasil-network/yggdrasil-go` (`v0.5.x`)
  - `bluetooth.html` ← `ratspeak/rsReticulum` (`v1.6.0`, `ble_peer.rs` ONLY — single peer-to-peer BLE standard; NO Columba duplicate, NO BLE RNode!)
  - `websocket.html`, `https.html`, `quic.html`, `webtransport.html`, `dns-rendezvous.html`, `iodine-dns.html`, `vsock.html`, `modem73.html`, `sdr.html` ← `Quad4-Software/Reticulum-Go` + Reticulum Discussion #1002
  - For every extended interface, verify and explicitly state whether the wiki **FOLLOWS upstream** OR **INTENTIONALLY BREAKS compatibility** (and why).

### 3. Strict Authoring & Aesthetic Rules (Do Not Violate)
1. **ZERO Code Snippets in Wiki HTML:** Never put `<pre>` blocks or source code dumps anywhere inside `public/wiki/**/*.html`. Describe every structure, wire frame, formula, and byte offset cleanly in tables and prose.
2. **Kid-Friendly `.lead` + Exact Technical Body:** Every page opens with an intuitive 10-year-old-friendly `.lead` paragraph, then exact bit-level wire specs and Do/Do-Not callout boxes (`.box-good` / `.box-bad` / `.box-warn` / `.box-cyan`).
3. **Strict Core Separation:** Never merge `ecosystem/` or `ext-interfaces/` logic into Pure RNS Core (`core/`, `crypto/`, `interfaces/`, `utilities/`). Keep all relative links and `wiki-nav.js` sidebar tree synchronized across all 60 pages.
4. **Preserve Theme:** Pure `#000000` canvas, restful cyan text/headings (no blinding `#ffffff` white), neon purple hyperlinks (`#d946ef`), and glowing neon green/red/cyan/amber boxes.
5. **Version Baseline Sync:** Update audited version tags inside `public/wiki/ai-start.html`, `public/wiki/ecosystem/*.html`, `public/wiki/ext-interfaces/*.html`, `src/App.tsx`, and `src/data/wikiCatalog.ts`.
6. **Regenerate Backup:** Rebuild `backup/reticulum-pure-core-wiki.adoc` from `public/wiki/**/*.html` (keep `backup/` strictly outside `public/` and `dist/` so it stays on GitHub without publishing onto the website).

### 4. Mandatory Automated Verification Before Finishing
1. Run `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) — both must exit 0.
2. Verify zero `<pre>` tags and zero missing relative `href`/`src` links across all built HTML files in `dist/`.
3. Verify `public/wiki/` + `src/` contain zero blinding `#ffffff` / `text-white` regressions.
4. Clean up `/tmp/Reticulum` after verification.
