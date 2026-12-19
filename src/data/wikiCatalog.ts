export type WikiCategory =
  | 'all'
  | 'entry'
  | 'core'
  | 'crypto'
  | 'interfaces'
  | 'utilities'
  | 'ecosystem'
  | 'ext-interfaces';

export interface WikiDocEntry {
  id: string;
  title: string;
  category: Exclude<WikiCategory, 'all'>;
  path: string;
  sourceModule: string;
  purpose: string;
  simpleSummary: string;
  aiMustDo: string;
}

export const WIKI_DOCS: WikiDocEntry[] = [
  {
    id: 'ai-start',
    title: 'AI Start Guide',
    category: 'entry',
    path: './wiki/ai-start.html',
    sourceModule: 'AI Onboarding Protocol (RNS v1.6.2)',
    purpose:
      'Mandatory onboarding interview: verifies latest Reticulum release against v1.6.2 baseline, asks target platform(s) (Android/Windows/Linux/macOS/iOS/Browser/Embedded) with OS incompatibility warnings, asks rough app structure (Shared-Instance Hub App, Single All-In-One App, Headless SDK, or custom), then asks language and interfaces.',
    simpleSummary:
      'Checks the Reticulum version, asks what system and app layout you want, warns if anything will not work on that OS, and then asks for your language and adapters.',
    aiMustDo:
      'Check latest Reticulum release vs v1.6.2 first, ask target OS + warn before building unsupported interfaces/tools, offer rough app structures (Hub / All-In-One / SDK / custom), then ask language (Rust/Go) and exact interfaces.',
  },
  {
    id: 'reticulum',
    title: 'Reticulum Orchestrator',
    category: 'core',
    path: './wiki/core/reticulum.html',
    sourceModule: 'RNS/Reticulum.py',
    purpose:
      'Boots the node, loads config keys, manages Master Shared Instance vs local client IPC on ports 37428/37429, and enforces global 500B MTU and 2% announce caps.',
    simpleSummary:
      'The post office boss that holds your radio antenna so all apps on your computer share one clean connection.',
    aiMustDo:
      'Enforce 500B global MTU, 16B truncated hashes, 2% interface announce bandwidth cap, and persistent transport_identity.',
  },
  {
    id: 'identity',
    title: 'Identity',
    category: 'core',
    path: './wiki/core/identity.html',
    sourceModule: 'RNS/Identity.py',
    purpose:
      'Manages 64B X25519 + Ed25519 keypairs, anti-collision known_destinations recall, Ed25519 announce verification, and ephemeral/ratchet decryption.',
    simpleSummary:
      'Your secret padlock keys and personal wax seal—no central usernames or servers needed.',
    aiMustDo:
      'Keep X25519 in bytes [0..32] and Ed25519 in [32..64]; reject colliding public keys; check ratchets newest-first.',
  },
  {
    id: 'destination',
    title: 'Destination',
    category: 'core',
    path: './wiki/core/destination.html',
    sourceModule: 'RNS/Destination.py',
    purpose:
      'Derives 16B hashes from dot-separated names + identity, defines SINGLE/GROUP/PLAIN/LINK types, packs Announce payloads, and rotates 512 ratchets.',
    simpleSummary:
      'Labeled mailboxes on your device (like Chat Inbox or File Drop), each turned into a short 16-byte address.',
    aiMustDo:
      'Reject dots in app/aspect names; keep HEADER_1 announces <= 484B; rotate ratchets every 1800s up to 512 keys.',
  },
  {
    id: 'packet',
    title: 'Packet',
    category: 'core',
    path: './wiki/core/packet.html',
    sourceModule: 'RNS/Packet.py',
    purpose:
      'Defines 19B HEADER_1 and 35B HEADER_2 layouts, Byte 0 flag bitmasks, all 21 Context opcodes, hop-invariant packet hashing, and 64B implicit vs 96B explicit proofs.',
    simpleSummary:
      'A tiny 500-byte postcard with a destination badge on front and zero sender home address.',
    aiMustDo:
      'Mask Byte 0 with 0x0F and drop hops + transport_id before SHA-256 packet hashing; default Identity.prove to 64B implicit proofs (unless use_implicit_proof=No) and Link.prove_packet to 96B explicit proofs.',
  },
  {
    id: 'transport',
    title: 'Transport',
    category: 'core',
    path: './wiki/core/transport.html',
    sourceModule: 'RNS/Transport.py',
    purpose:
      'Routes packets hop-by-hop across Path, Reverse, Link, Announce, and Tunnel tables; executes IFAC XOR masking; answers Path Requests and Tunnel Synthesis.',
    simpleSummary:
      'Passes letters one hop closer using sticky notes learned from Announces—no central map needed.',
    aiMustDo:
      'Drop at hops >= 128; switch HEADER_1 <-> HEADER_2 cleanly; enforce 2% announce queue cap and double-hashed IFAC.',
  },
  {
    id: 'link',
    title: 'Link',
    category: 'core',
    path: './wiki/core/link.html',
    sourceModule: 'RNS/Link.py',
    purpose:
      'Establishes forward-secret tunnels via 3-packet ECDH (LINKREQUEST, LRPROOF, LRRTT), negotiates MTU signalling bytes, keepalives, LINKIDENTIFY, and RPC calls.',
    simpleSummary:
      'Clicks together a private forward-secret walkie-talkie tunnel in 3 quick steps while keeping callers anonymous.',
    aiMustDo:
      'Strip 3B MTU suffix from LINKREQUEST hashable bytes before deriving 16B link_id; purge all keys on CLOSED.',
  },
  {
    id: 'channel',
    title: 'Channel',
    category: 'core',
    path: './wiki/core/channel.html',
    sourceModule: 'RNS/Channel.py',
    purpose:
      'Delivers ordered, deduplicated, retried application messages over Links using 6B envelopes (>HHH) and wrap-safe 16-bit sequence numbers.',
    simpleSummary:
      'Numbers message cards in order so your app receives everything cleanly without gaps or repeats.',
    aiMustDo:
      'Reserve MSGTYPE >= 0xF000 for system types; handle uint16 wraparound safely; tear down Link after 5 failed retries.',
  },
  {
    id: 'buffer',
    title: 'Buffer',
    category: 'core',
    path: './wiki/core/buffer.html',
    sourceModule: 'RNS/Buffer.py',
    purpose:
      'Layers bidirectional continuous byte streams (stream IDs 0..16383) over Channel SMT_STREAM_DATA (0xFF00) with optional 16 KB-capped bz2 compression.',
    simpleSummary:
      'Turns Channel cards into a two-way pipe for continuous typing, terminal shells, or streaming bytes.',
    aiMustDo:
      'Pack EOF(0x8000) + compressed(0x4000) + stream_id(0x3FFF) in 2B header; cap bz2 decompression at 16,384 bytes.',
  },
  {
    id: 'resource',
    title: 'Resource',
    category: 'core',
    path: './wiki/core/resource.html',
    sourceModule: 'RNS/Resource.py',
    purpose:
      'Transfers arbitrary files via 1 MB-1 segments, bz2 auto-compression, 4B map hashes, HMU pagination, sliding windows, 3B metadata prefix, and 64B proofs.',
    simpleSummary:
      'Squeezes big files, slices them into puzzle pieces with 4-byte fingerprints, and sends proof when complete.',
    aiMustDo:
      'Never double-encrypt RESOURCE (0x01) parts; defer large hashmaps via RESOURCE_HMU rather than exceeding Link MDU.',
  },
  {
    id: 'stamps',
    title: 'Stamps',
    category: 'core',
    path: './wiki/core/stamps.html',
    sourceModule: 'RNS/Stamps.py',
    purpose:
      'Computes & validates fractional Proof-of-Work stamps via 8-bit fixed-point TAB targets and mines Link Request keystamps directly inside X25519 keys.',
    simpleSummary:
      'Tiny CPU math postage stamps that stop spammers from clogging slow radios without touching blockchains.',
    aiMustDo:
      'Match authoritative 256-entry TAB integer arithmetic (verify TAB_DIGEST) and mine off the main routing thread.',
  },
  {
    id: 'storage',
    title: 'Storage',
    category: 'core',
    path: './wiki/core/storage.html',
    sourceModule: 'RNS/Storage.py',
    purpose:
      'Persists known destinations and ratchets safely, runs bounded columnar AnnounceRateTable limits, and deduplicates seen packets in two-generation buckets.',
    simpleSummary:
      'The node notebook remembering friends across restarts and dropping duplicate packet echoes in fixed RAM.',
    aiMustDo:
      'Rotate two-generation PacketHashlist buckets for bounded RAM; use atomic temp-write + rename or SQLite transactions.',
  },
  {
    id: 'discovery',
    title: 'Discovery',
    category: 'core',
    path: './wiki/core/discovery.html',
    sourceModule: 'RNS/Discovery.py',
    purpose:
      'Broadcasts discoverable gateway interfaces using exact MsgPack integer keys (0xFF..0x0E), verifies stamp threshold 16, and honors signed blackholes.',
    simpleSummary:
      'Lets public bridge hubs hang out a signed address sign so nearby nodes connect cleanly while blocking bad peers.',
    aiMustDo:
      'Enforce blackhole filtering and minimum stamp value 16 before saving or auto-connecting discovered hubs.',
  },
  {
    id: 'resolver',
    title: 'Resolver',
    category: 'core',
    path: './wiki/core/resolver.html',
    sourceModule: 'RNS/Resolver.py',
    purpose:
      'Intentionally minimal empty naming hook reserved in pure core RNS for future decentralized identity lookup.',
    simpleSummary:
      'An empty toolbox slot saved for human-friendly nicknames later without adding central DNS.',
    aiMustDo:
      'Keep as a clean unimplemented stub returning None in pure core.',
  },
  {
    id: 'test-vectors',
    title: 'Known-Good Test Vectors',
    category: 'core',
    path: './wiki/core/test-vectors.html',
    sourceModule: 'tests/*.py',
    purpose:
      'Provides official deterministic hex check vectors across SHA-256, SHA-512, HKDF, fixed Identity keys, Ed25519 seals, Token decryption, Destination hashes, Packet hashes, HDLC, IFAC, and Stamp targets.',
    simpleSummary:
      'An answer sheet of known inputs and hex outputs proving your build matches official Reticulum bit-for-bit.',
    aiMustDo:
      'Pass every deterministic hex vector in core/test-vectors.html before connecting to live nodes.',
  },
  {
    id: 'x25519',
    title: 'X25519 Key Exchange',
    category: 'crypto',
    path: './wiki/crypto/x25519.html',
    sourceModule: 'RNS/Cryptography/X25519.py',
    purpose:
      'Executes constant-time RFC 7748 Montgomery Curve25519 ECDH key agreement in tiny 32B keys for SINGLE packets, ratchets, and Link tunnels.',
    simpleSummary:
      'Two nodes mix secret colors in public and arrive at the exact same private key without sharing secrets.',
    aiMustDo:
      'Use constant-time RFC 7748 X25519, clamp private scalars, reject all-zero shared secrets, and stretch via HKDF.',
  },
  {
    id: 'ed25519',
    title: 'Ed25519 Signatures',
    category: 'crypto',
    path: './wiki/crypto/ed25519.html',
    sourceModule: 'RNS/Cryptography/Ed25519.py',
    purpose:
      'Produces and verifies deterministic 64B RFC 8032 digital signatures for Announces, explicit proofs, LRPROOFs, LINKIDENTIFY, and IFAC tags.',
    simpleSummary:
      'An unforgeable digital wax seal proving who sent an announce or receipt and that zero bytes changed.',
    aiMustDo:
      'Use pure RFC 8032 Ed25519 (never pre-hashed Ed25519ph) and enforce canonical signature verification.',
  },
  {
    id: 'hkdf-sha256',
    title: 'HKDF & SHA-256',
    category: 'crypto',
    path: './wiki/crypto/hkdf-sha256.html',
    sourceModule: 'RNS/Cryptography/HKDF.py & Hashes.py',
    purpose:
      'Derives 64B Token encryption/HMAC keys using RFC 5869 HKDF-SHA256 and hashes messages into 32B, 16B, and 10B RNS identifiers.',
    simpleSummary:
      'A fingerprint blender and key factory turning raw secrets into clean AES+HMAC keys and compact addresses.',
    aiMustDo:
      'Use identity.hash for SINGLE packets, link_id for Links, and IFAC_SALT adf54d88... for IFAC network keys.',
  },
  {
    id: 'token-aes-hmac',
    title: 'Token (AES-256-CBC + HMAC)',
    category: 'crypto',
    path: './wiki/crypto/token-aes-hmac.html',
    sourceModule: 'RNS/Cryptography/Token.py',
    purpose:
      'Authenticated encryption vault trimming Fernet version/timestamp header down to 48B overhead (16B IV + AES-256-CBC + 32B HMAC-SHA256).',
    simpleSummary:
      'A steel lockbox with random padding and tamper alarm that strips clock timestamps to save bytes and protect privacy.',
    aiMustDo:
      'Split 64B key as HMAC[0..32] + AES[32..64]; verify HMAC in constant time BEFORE AES-CBC decryption.',
  },
  {
    id: 'interface-base',
    title: 'Interface Base',
    category: 'interfaces',
    path: './wiki/interfaces/interface-base.html',
    sourceModule: 'RNS/Interfaces/Interface.py',
    purpose:
      'Defines the driver contract, all 7 routing modes (0x01..0x07), double-hashed IFAC derivation, ingress burst throttling, and 2% announce queuing.',
    simpleSummary:
      'The universal hitch letting radios, serial wires, local sockets, and internet hubs snap cleanly into Transport.',
    aiMustDo:
      'Implement all 7 interface modes, IFAC key stretching, ingress limits (3 Hz / 10 Hz), and 2% outbound queues.',
  },
  {
    id: 'local',
    title: 'Local Interface',
    category: 'interfaces',
    path: './wiki/interfaces/local.html',
    sourceModule: 'RNS/Interfaces/LocalInterface.py',
    purpose:
      'Activated automatically via [reticulum] share_instance = Yes; connects client apps to the Shared Instance daemon via Unix abstract sockets or loopback 127.0.0.1:37428 with HDLC framing.',
    simpleSummary:
      'An indoor intercom cable turned on by share_instance = Yes so every local app shares one background daemon safely.',
    aiMustDo:
      'Activate via [reticulum] share_instance = Yes (never [interfaces]), bind loopback/Unix domain only, and frame with HDLC 0x7E/0x7D.',
  },
  {
    id: 'auto',
    title: 'Auto Interface',
    category: 'interfaces',
    path: './wiki/interfaces/auto.html',
    sourceModule: 'RNS/Interfaces/AutoInterface.py',
    purpose:
      'Zero-setup local Wi-Fi/Ethernet neighbor discovery via IPv6 link-local multicast on ports 29716 and 42671 with SHA-256 group peer verification.',
    simpleSummary:
      'Lets devices on the same home Wi-Fi or LAN discover each other automatically without typing IPs.',
    aiMustDo:
      'Verify 32B discovery token SHA-256(group_id || peer_ip), filter self-echoes, and set HW_MTU=1196 fixed.',
  },
  {
    id: 'tcp',
    title: 'TCP Interface',
    category: 'interfaces',
    path: './wiki/interfaces/tcp.html',
    sourceModule: 'RNS/Interfaces/TCPInterface.py',
    purpose:
      'Bridges Reticulum across IP/internet networks in client or server mode using HDLC (or optional KISS) stream framing with TCP_NODELAY.',
    simpleSummary:
      'An internet bridge connecting distant radio islands across standard TCP connections.',
    aiMustDo:
      'Set TCP_NODELAY=1, decode arbitrary TCP read boundaries via persistent HDLC/KISS stream buffers, run tunnel synth.',
  },
  {
    id: 'backbone',
    title: 'Backbone Interface',
    category: 'interfaces',
    path: './wiki/interfaces/backbone.html',
    sourceModule: 'RNS/Interfaces/BackboneInterface.py',
    purpose:
      'Event-driven non-blocking TCP relay hub supporting 500+ peers, 1 MB HW_MTU, epoll backpressure watermarks, slow-peer drops, and flap blocks.',
    simpleSummary:
      'A high-speed train station version of TCP engineered for busy public relay servers.',
    aiMustDo:
      'Use non-blocking event I/O, keep HDLC wire compatibility with TCPInterface, and reap stalled send queues > 4 MB.',
  },
  {
    id: 'udp',
    title: 'UDP Interface',
    category: 'interfaces',
    path: './wiki/interfaces/udp.html',
    sourceModule: 'RNS/Interfaces/UDPInterface.py',
    purpose:
      'Transmits one raw Reticulum packet directly inside one connectionless UDP datagram with zero HDLC or KISS wrapping (1,064B HW_MTU).',
    simpleSummary:
      'Tosses sealed packets straight across local IP networks with zero extra wrapper bytes.',
    aiMustDo:
      'Send raw Reticulum bytes with zero framing headers and support SO_BROADCAST for LAN broadcast.',
  },
  {
    id: 'rnode',
    title: 'RNode & RNode Multi',
    category: 'interfaces',
    path: './wiki/interfaces/rnode.html',
    sourceModule: 'RNS/Interfaces/RNodeInterface.py',
    purpose:
      'Controls LoRa radio boards over KISS serial opcodes (CMD_DETECT 0x08, radio tuning, airtime duty locks, RSSI/SNR decoding, HW_MTU 508B).',
    simpleSummary:
      'Talks directly to USB LoRa radios to beam encrypted messages miles off-grid without cell towers.',
    aiMustDo:
      'Run CMD_DETECT (0x73->0x46), check firmware >= 1.52 before enabling radio TX, and unescape KISS telemetry.',
  },
  {
    id: 'serial-kiss',
    title: 'Serial, KISS & AX.25',
    category: 'interfaces',
    path: './wiki/interfaces/serial-kiss.html',
    sourceModule: 'SerialInterface, KISSInterface, AX25KISSInterface',
    purpose:
      'Supports direct serial UART wires (HDLC), packet radio KISS TNC modems, and 16B amateur radio AX.25 UI callsign headers (564B HW_MTU).',
    simpleSummary:
      'Connects serial cables and classic ham radio modems using clean HDLC, KISS, or callsign frames.',
    aiMustDo:
      'Keep HDLC (0x7E) strictly separate from KISS (0xC0) and bit-shift 6-char AX.25 callsigns left by 1 bit.',
  },
  {
    id: 'pipe',
    title: 'Pipe Interface',
    category: 'interfaces',
    path: './wiki/interfaces/pipe.html',
    sourceModule: 'RNS/Interfaces/PipeInterface.py',
    purpose:
      'Exchanges HDLC-framed Reticulum packets over stdin/stdout with any external CLI transport subprocess with automatic respawn (1,064B HW_MTU).',
    simpleSummary:
      'Lets any outside command-line program pass packets into Reticulum like notes under a door.',
    aiMustDo:
      'Flush stdout/stdin on every frame and keep child logs strictly off stdout.',
  },
  {
    id: 'i2p',
    title: 'I2P Interface + Setup',
    category: 'interfaces',
    path: './wiki/interfaces/i2p.html',
    sourceModule: 'RNS/Interfaces/I2PInterface.py',
    purpose:
      'Includes step-by-step i2pd setup plus full SAM v3 (127.0.0.1:7656) protocol spec for persistent .b32.i2p tunnels and keepalive watchdogs.',
    simpleSummary:
      'Connects nodes worldwide through anonymous peer-to-peer .b32.i2p tunnels without exposing home IPs or ports.',
    aiMustDo:
      'Speak SAM v3 HELLO/DEST GENERATE/SESSION CREATE/STREAM CONNECT, persist keys in storage/i2p/, send 0x7E 0x7E keepalives.',
  },
  {
    id: 'weave',
    title: 'Weave Interface',
    category: 'interfaces',
    path: './wiki/interfaces/weave.html',
    sourceModule: 'RNS/Interfaces/WeaveInterface.py',
    purpose:
      'Communicates with Weave mesh radio switches using WDLC opcodes (0x00..0x06) inside HDLC serial frames at 1,024B fixed MTU.',
    simpleSummary:
      'Plugs into Weave mesh hardware and automatically spawns clean neighbor endpoints as radios appear.',
    aiMustDo:
      'Enforce FIXED_MTU=1024, track 4B switch_id = sig_pub[-4:], and manage spawned WeaveInterfacePeer children.',
  },
  {
    id: 'utilities',
    title: 'Built-In RNS Utilities',
    category: 'utilities',
    path: './wiki/utilities/utilities.html',
    sourceModule: 'RNS/Utilities/*',
    purpose:
      'Documents all 12 official CLI utilities (rnsd, rnstatus, rnpath, rnprobe, rnid, rncp, rnx, rnsh, rngit, rnodeconf, rnpkg, rnir).',
    simpleSummary:
      'The 12 handy pocket terminal tools for daemon status, ping tests, file copy, remote shells, and radio setup.',
    aiMustDo:
      'Ask which CLI utilities are requested; wire them over local shared-instance RPC without adding a web frontend.',
  },
  // --- 06 · Ecosystem Protocols & Tools (STRICTLY SEPARATED FROM PURE RNS CORE) ---
  {
    id: 'lxmf',
    title: 'LXMF (v1.3.2)',
    category: 'ecosystem',
    path: './wiki/ecosystem/lxmf.html',
    sourceModule: 'markqvist/LXMF v1.3.2 (incl. lxmd & lxm://)',
    purpose:
      'Complete LXMF spec in one page: 96B wire format, fields, stamps, tickets, SQLite state, lxm:// QR paper messages, lxma:// contact binding, and full Propagation Node store-and-forward RPC.',
    simpleSummary:
      'The complete letter-writing system on top of Reticulum—messages, QR paper letters, spam stamps, and offline drop-box Propagation Nodes all in one place.',
    aiMustDo:
      'Keep strictly outside pure RNS core; include Propagation Node (/offer, /get, /pn/*) and lxm:// paper decoding inside LXMF.',
  },
  {
    id: 'lxst',
    title: 'LXST (v0.6.0)',
    category: 'ecosystem',
    path: './wiki/ecosystem/lxst.html',
    sourceModule: 'markqvist/LXST v0.6.0',
    purpose:
      'Streaming signal transport pipeline over Reticulum Links with Codec2, Opus, and Raw PCM codecs, framing headers, and jitter control.',
    simpleSummary:
      'Turns Reticulum tunnels into smooth live audio pipes supporting tiny low-bitrate voice or crisp Opus sound.',
    aiMustDo:
      'Layer strictly atop RNS Links; preserve exact Codec2/Opus/Raw frame headers and signal negotiation opcodes.',
  },
  {
    id: 'radio',
    title: 'Radio / Telephony (v0.6.0)',
    category: 'ecosystem',
    path: './wiki/ecosystem/radio.html',
    sourceModule: 'markqvist/LXST v0.6.0 (Primitives/Telephony.py)',
    purpose:
      'Bidirectional voice calling and push-to-talk signaling state machines built directly on top of LXST streams.',
    simpleSummary:
      'Adds ring, answer, hangup, and walkie-talkie style voice calling over encrypted Reticulum links.',
    aiMustDo:
      'Build atop LXST rather than core RNS; enforce explicit call state transitions and audio mute/teardown cleanup.',
  },
  {
    id: 'rrc',
    title: 'RRC Chat (v0.3.2)',
    category: 'ecosystem',
    path: './wiki/ecosystem/rrc.html',
    sourceModule: 'kc1awv/rrcd v0.3.2',
    purpose:
      'Reticulum Relay Chat protocol specification: envelope layout, msgpack codec, room join/leave/msg/nick/mode messages, and hub constants.',
    simpleSummary:
      'Group chat rooms (like classic IRC) running cleanly across Reticulum Links without central servers.',
    aiMustDo:
      'Implement exact rrcd v0.3.2 envelope fields, message types, and room limits outside pure RNS core.',
  },
  {
    id: 'nomadnet',
    title: 'NomadNet (v1.5.2)',
    category: 'ecosystem',
    path: './wiki/ecosystem/nomadnet.html',
    sourceModule: 'markqvist/NomadNet v1.5.2',
    purpose:
      'Decentralized node pages, request paths, file downloads, dynamic executable pages, and complete Micron (.mu) terminal markup specification.',
    simpleSummary:
      'A tiny off-grid mini-web of text pages and file downloads that works effortlessly over slow LoRa radios.',
    aiMustDo:
      'Implement exact Micron markup tokens and RNS Link request paths without embedding HTML/web bloat into core.',
  },
  {
    id: 'retibbs',
    title: 'RetiBBS (7c26d2c)',
    category: 'ecosystem',
    path: './wiki/ecosystem/retibbs.html',
    sourceModule: 'kc1awv/RetiBBS @ 7c26d2c',
    purpose:
      'Bulletin board system over Reticulum Links and LXMF: main menu protocol, message boards, reply handlers, and live multi-user chat rooms.',
    simpleSummary:
      'A classic retro bulletin board over Reticulum where callers browse menus, post on boards, and chat live.',
    aiMustDo:
      'Keep strictly separated as an app layer atop RNS Links and LXMF; follow exact RetiBBS command and reply formats.',
  },
  {
    id: 'rns-filesync',
    title: 'RNS-Filesync',
    category: 'ecosystem',
    path: './wiki/ecosystem/rns-filesync.html',
    sourceModule: 'Quad4-Software/RNS-Filesync',
    purpose:
      'Decentralized peer-to-peer directory sync over rns_filesync.filesync: 4 KB delta-block SHA-256 Resources, 7 MsgPack control msgs, path jail, and rngit-style ACLs.',
    simpleSummary:
      'Keeps shared folders synced across friends’ devices with zero cloud servers—only sending the 4 KB pieces that changed.',
    aiMustDo:
      'Enforce deny-by-default ACLs, strict path jail (block .. and .rns-filesync.db), atomic writes, and full SHA-256 verify after delta commit.',
  },
  {
    id: 'telemetry-maps',
    title: 'Telemetry & Offline Maps',
    category: 'ecosystem',
    path: './wiki/ecosystem/telemetry-maps.html',
    sourceModule: 'Sideband / MeshChatX / Columba / RCH',
    purpose:
      'Exact Sensor.SID_* IDs (0x00..0x1A, 0xFF), big-endian binary GPS packing (!i!i!i!I!i!H), MBTiles offline maps, UTM/MGRS/Plus Codes, RCH, and LXMF-to-MQTT bridge.',
    simpleSummary:
      'Packs GPS dots, battery levels, and sensor readings into tiny binary snapshots carried inside LXMF for offline maps.',
    aiMustDo:
      'Reject out-of-range lat/lon, NaN/Inf, and bool-as-int values; use TMS inverted-Y tile rows for MBTiles.',
  },
  {
    id: 'lrgp',
    title: 'LRGP (v0.4 Gaming)',
    category: 'ecosystem',
    path: './wiki/ecosystem/lrgp.html',
    sourceModule: 'ratspeak/lrgp-py & lrgp-rs (Spec v0.4)',
    purpose:
      'Cross-client 2-player multiplayer game protocol inside LXMF fields 0xFB ("lrgp.v1") and 0xFD (200B canonical 5-key envelope, 8B replay nonce, Chess/TTT/Four-in-a-Row).',
    simpleSummary:
      'Lets friends play turn-based games over encrypted LXMF messages across any client while non-game clients show clean fallback text.',
    aiMustDo:
      'Use native MsgPack string/map values (never bin-wrapped), enforce 200B cap + replay cache, and always verify moves locally.',
  },
  {
    id: 'rch',
    title: 'RCH / R3AKT Community Hub',
    category: 'ecosystem',
    path: './wiki/ecosystem/rch.html',
    sourceModule: 'FreeTAKTeam/Reticulum-Community-Hub',
    purpose:
      'Shared community/emergency coordination hub over LXMF FIELD_COMMANDS (0x09): topics, missions, checklists, markers, EAM, telemetry, REST/WS API, and optional TAK/CoT bridge.',
    simpleSummary:
      'Connects field apps, maps, checklists, and emergency messages through a shared Reticulum coordination hub.',
    aiMustDo:
      'Accept legacy named/numeric selectors and mission-style command_type envelopes (max 256 entries); keep SQLite as durable history owner.',
  },
  {
    id: 'rnview',
    title: 'rnview (Remote View)',
    category: 'ecosystem',
    path: './wiki/ecosystem/rnview.html',
    sourceModule: 'markqvist/rnview',
    purpose:
      'Official standalone remote camera capture utility over rnview.remote Link RPC /image with allow-list identity auth returning raw WebP frames.',
    simpleSummary:
      'Lets authorized friends request a resized live camera snapshot directly over an encrypted Reticulum Link.',
    aiMustDo:
      'Require ALLOW_LIST Link identity verification, enforce 60s minimum announce interval, and scope q/w/h per request.',
  },
  // --- 07 · Extended Non-Core Interfaces (BEST-OF SELECTION, ZERO CORE DUPLICATES) ---
  {
    id: 'yggdrasil',
    title: 'Yggdrasil (MeshChatX)',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/yggdrasil.html',
    sourceModule: 'MeshChatX v5.0.0 + yggdrasil-go v0.5.x',
    purpose:
      'FOLLOWS upstream: configures standard RNS TCPClient/TCPServer over Yggdrasil 200::/7 TUN IPv6 addresses with zero custom wire framing.',
    simpleSummary:
      'Gives nodes a permanent encrypted IPv6 mesh address and connects Reticulum over standard TCP.',
    aiMustDo:
      'Use standard TCPInterface over OS 200::/7 TUN; support bare and bracketed IPv6 literals; never run AutoInterface over TUN.',
  },
  {
    id: 'hotspot',
    title: 'Hotspot (MeshChatX)',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/hotspot.html',
    sourceModule: 'MeshChatX v5.0.0 (LocalLink.java)',
    purpose:
      'FOLLOWS upstream: Android Local-Only Hotspot AP creation, WIFI: QR/NFC credential URI encoding, and AutoInterface/UDP binding.',
    simpleSummary:
      'Turns one phone into a private offline Wi-Fi bubble so nearby friends join via QR or NFC tap.',
    aiMustDo:
      'Enforce 15s start timeout, escape WIFI: special chars, cap SSID=32/PSK=63, and run AutoInterface/UDP over AP.',
  },
  {
    id: 'wifi-join',
    title: 'Wi-Fi Join (MeshChatX)',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/wifi-join.html',
    sourceModule: 'MeshChatX v5.0.0 (LocalLink.java + locallinkUri.js)',
    purpose:
      'FOLLOWS WIFI: URI spec & IMPROVES Android binding: strict parser + WifiNetworkSpecifier without NET_CAPABILITY_INTERNET + per-socket bindSocket upgrade.',
    simpleSummary:
      'Joins an offline hotspot cleanly from a QR/NFC pass without dropping your phone’s cellular or LAN routes.',
    aiMustDo:
      'Reject malformed escapes/lengths in WIFI: parser; prefer per-socket network.bindSocket() over global bindProcessToNetwork().',
  },
  {
    id: 'wifi-aware',
    title: 'Wi-Fi Aware (MeshChatX & Go)',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/wifi-aware.html',
    sourceModule: 'MeshChatX v5.0.0 & Reticulum-Go',
    purpose:
      'FOLLOWS upstream verbatim: NAN service meshchatx-locallink-v1, MCX1: passphrase prefix, DPREQ trigger, TCP port 42434, rate caps, and HDLC framing.',
    simpleSummary:
      'Lets nearby phones automatically find each other and open a fast direct Wi-Fi pipe with zero routers or passwords.',
    aiMustDo:
      'Match exact SERVICE_NAME, MCX1:+32hex info, DPREQ trigger, MAX_PEERS=8, port 42434, and TCPInterface HDLC framing.',
  },
  {
    id: 'wifi-direct',
    title: 'Wi-Fi Direct (MeshChatX)',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/wifi-direct.html',
    sourceModule: 'MeshChatX v5.0.0 (LocalLink.java)',
    purpose:
      'FOLLOWS upstream verbatim: Android WifiP2pManager 2.4 GHz Group Owner with DIRECT-mc- prefix, 29-char unambiguous token alphabet, and WIFI: handoff.',
    simpleSummary:
      'Creates a sturdy 2.4 GHz temporary Wi-Fi campfire any phone or laptop can join using a QR or NFC pass.',
    aiMustDo:
      'Use DIRECT-mc- + randomToken(4), 16-char passphrase, GROUP_OWNER_BAND_2GHZ, 20s timeout, and read actual creds via requestGroupInfo().',
  },
  {
    id: 'nfc',
    title: 'NFC HCE (MeshChatX)',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/nfc.html',
    sourceModule: 'MeshChatX v5.0.0 (NfcShareService.java + apduservice.xml)',
    purpose:
      'FOLLOWS upstream verbatim: ISO-DEP HCE AID F04D43585331, MCX1+uint16BE header, INS_GET_NEXT 0x02, 245B chunks, 2048B max payload.',
    simpleSummary:
      'Tap two phones back-to-back to whisper a Wi-Fi password or contact card—never private keys or live packets.',
    aiMustDo:
      'Register proprietary AID F04D43585331 under category="other"; cap payload at 2048B; always confirm with user before joining.',
  },
  {
    id: 'satellite',
    title: 'Satellite (MeshChatX + SBD)',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/satellite.html',
    sourceModule: 'MeshChatX v5.0.0 probe + Narrowband Bridge Profile',
    purpose:
      'FOLLOWS RNS for IP sats (Starlink/VSAT); documents INTENTIONAL breaking 4B fragment bridge for <500B narrowband modems (Iridium SBD 340B/270B).',
    simpleSummary:
      'Checks phone satellite support, tunes TCP for high-delay IP space links, and safely slices packets for tiny satellite modems.',
    aiMustDo:
      'Never lower core RNS.MTU below 500B; isolate 4B narrowband fragmentation inside a paired external gateway daemon with strict allowlists.',
  },
  {
    id: 'bluetooth',
    title: 'Bluetooth LE Peer (RatSpeak)',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/bluetooth.html',
    sourceModule: 'ratspeak/rsReticulum v1.6.0 (ble_peer.rs)',
    purpose:
      'SINGLE chosen peer-to-peer BLE standard (13370001-...): intentionally replaces Columba BLE for privacy (no static ID char), DoS safety (64 frags/1000B cap), and keepalives. No RNode-BT.',
    simpleSummary:
      'The one privacy-first Bluetooth protocol for passing Reticulum messages directly between nearby phones and devices.',
    aiMustDo:
      'Do NOT register 13370004-...; bind identity only via verified announce; enforce 0x00 keepalive, 64-frag/1000B caps, and collision wrapping.',
  },
  {
    id: 'websocket',
    title: 'WebSocket (RFC 6455)',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/websocket.html',
    sourceModule: 'Reticulum-Go (websocket_native.go)',
    purpose:
      'FOLLOWS RFC 6455 binary framing: 1 WSOpcodeBinary (0x02) frame = 1 raw RNS packet (no HDLC), Ping/Pong/Close handling, 64-frag cap, 4096B control cap.',
    simpleSummary:
      'Carries raw Reticulum packets cleanly through standard ws:// and wss:// web connections and proxies.',
    aiMustDo:
      'Mask client frames with 4B random key, validate Sec-WebSocket-Accept, reject text frames, and apply IFAC per packet.',
  },
  {
    id: 'https',
    title: 'HTTPS Long-Poll',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/https.html',
    sourceModule: 'Reticulum-Go (https.go)',
    purpose:
      'INTENTIONALLY BREAKS MeshChatX RNS-over-HTTP: full-duplex POST /rns/send + GET /rns/poll (25s), X-RNS-Peer header, 1024 peer cap, ECDSA P-256 SPKI pin.',
    simpleSummary:
      'Passes Reticulum traffic through HTTP-only firewalls using separate send and long-poll HTTPS requests.',
    aiMustDo:
      'Require peer_key SPKI SHA-256 pin or IFAC; enforce MTU+128B body limit and 10 min idle peer eviction.',
  },
  {
    id: 'quic',
    title: 'QUIC (ALPN rns)',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/quic.html',
    sourceModule: 'Reticulum-Go (quic.go + quic_tls.go)',
    purpose:
      'FOLLOWS Reticulum-Go: UDP + TLS 1.3 ALPN "rns" port 4242, 1 bidi HDLC stream, 15s keepalive, 60s idle, max 4 streams, ECDSA P-256 SPKI pin or IFAC.',
    simpleSummary:
      'Fast encrypted UDP stream tunnel that handles NAT changes better than plain TCP.',
    aiMustDo:
      'Reject server start without peer_key pin or IFAC; use constant-time SPKI SHA-256 check and chmod 0600 keys.',
  },
  {
    id: 'webtransport',
    title: 'WebTransport (HTTP/3)',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/webtransport.html',
    sourceModule: 'Reticulum-Go (webtransport.go)',
    purpose:
      'FOLLOWS Reticulum-Go: HTTP/3 /rns port 4433 with datagram (default), stream (HDLC), and dual modes; 16 incoming streams; SPKI pin compatible with browsers.',
    simpleSummary:
      'Lets browsers and native nodes connect directly over HTTP/3 datagrams or streams without public CA certs.',
    aiMustDo:
      'Default transport_mode to datagram; support stream HDLC and dual mode with ECDSA P-256 SHA-256 cert pinning.',
  },
  {
    id: 'dns-rendezvous',
    title: 'DNS Rendezvous (TXT)',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/dns-rendezvous.html',
    sourceModule: 'Reticulum-Go (dns_rendezvous.go)',
    purpose:
      'FOLLOWS Reticulum-Go: polls DNS TXT records (rns=udp://host:port or key-value) every 60s and sends plain UDPInterface packets.',
    simpleSummary:
      'Looks up a friend’s changing IP address from a DNS TXT record every minute without a custom server.',
    aiMustDo:
      'Validate 1 <= port <= 65535 and non-empty host; keep last valid endpoint on malformed TXT updates.',
  },
  {
    id: 'iodine-dns',
    title: 'Iodine DNS Tunnel Preset',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/iodine-dns.html',
    sourceModule: 'Reticulum Discussion #1002',
    purpose:
      'FOLLOWS standard UDPInterface: preset over iodine dns0 TUN (10.0.0.1:6969, 20 kbps cap, NS delegation) for DNS-only captive portals.',
    simpleSummary:
      'Carries Reticulum packets inside DNS queries as a slow fallback through locked-down Wi-Fi portals.',
    aiMustDo:
      'Cap bitrate at 20,000 bps and use 500B MTU to avoid announce floods and heavy DNS fragmentation.',
  },
  {
    id: 'vsock',
    title: 'AF_VSOCK (Host/VM)',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/vsock.html',
    sourceModule: 'Reticulum-Go (vsock.go)',
    purpose:
      'FOLLOWS Reticulum-Go: Linux virtio sockets (CID 1 local, 2 host, 3+ guest; port 4242) with HDLC framing and 1 Gbps nominal bitrate.',
    simpleSummary:
      'Links a Linux virtual machine or microVM straight to its host with zero virtual network cards or IP addresses.',
    aiMustDo:
      'Guard compilation to Linux only; use shared HDLC toggle decoder and apply IFAC when multiple VMs share a listener.',
  },
  {
    id: 'modem73',
    title: 'Modem73 HF (KISS+JSON)',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/modem73.html',
    sourceModule: 'Reticulum-Go (modem73.go + modem73_control.go)',
    purpose:
      'FOLLOWS Reticulum-Go: TCP KISS port 8001 + 4B-BE len-prefixed JSON control port 8073 (1 MiB cap, get_config, dynamic MTU/bitrate/short_oper_mode).',
    simpleSummary:
      'Connects Reticulum to adaptive HF radio modems that adjust speed and packet size automatically on the air.',
    aiMustDo:
      'Cap control JSON at 1 MiB, clamp MTU floor to 500B, and adjust path-request timeout hook using live bitrate.',
  },
  {
    id: 'sdr',
    title: 'SDR Transceiver (Lab)',
    category: 'ext-interfaces',
    path: './wiki/ext-interfaces/sdr.html',
    sourceModule: 'Reticulum-Go (sdr.go)',
    purpose:
      'Experimental burst-modem interface (mock, rtltcp, rtlsdr, hackrf) at 433 MHz / 2 MSPS / 1200 bps for RF lab testing only.',
    simpleSummary:
      'Experimental hook for running Reticulum over software-defined radios in a licensed lab test setup.',
    aiMustDo:
      'Keep marked lab-only; reject unknown modem names other than "burst" and direct field users to RNodeInterface.',
  },
];

export const INTERFACE_CHOICES = WIKI_DOCS.filter(
  (doc) => doc.category === 'interfaces' && doc.id !== 'interface-base'
);

export const ECOSYSTEM_CHOICES = WIKI_DOCS.filter((doc) => doc.category === 'ecosystem');

export const EXT_INTERFACE_CHOICES = WIKI_DOCS.filter((doc) => doc.category === 'ext-interfaces');
