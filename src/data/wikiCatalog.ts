export type WikiCategory = 'all' | 'entry' | 'core' | 'crypto' | 'interfaces' | 'utilities';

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
      'Mandatory onboarding interview: verifies latest Reticulum release against v1.6.2 baseline (asks user before proceeding if offline or outdated, aborts & refers to maintainer if declined), asks language and interfaces, and locks pure core build order.',
    simpleSummary:
      'Checks you are building the right Reticulum version first, then asks what language and hardware adapters you want instead of guessing.',
    aiMustDo:
      'Check latest Reticulum release vs v1.6.2 first (ask user if unreachable/older; abort and refer to Reticulum Wiki maintainer if declined), then ask language (Rust/Go) and exact interfaces.',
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
];

export const INTERFACE_CHOICES = WIKI_DOCS.filter(
  (doc) => doc.category === 'interfaces' && doc.id !== 'interface-base'
);
