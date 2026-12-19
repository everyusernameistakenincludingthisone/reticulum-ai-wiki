import { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Cpu,
  ExternalLink,
  FolderTree,
  Menu,
  PlayCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatedExplainer } from './components/AnimatedExplainer';
import {
  ECOSYSTEM_CHOICES,
  EXT_INTERFACE_CHOICES,
  INTERFACE_CHOICES,
  WIKI_DOCS,
  WikiCategory,
  WikiDocEntry,
} from './data/wikiCatalog';

type WorkspaceMode = 'overview' | 'ai-builder' | 'reader';

const SIDEBAR_GROUPS: { id: Exclude<WikiCategory, 'all'>; label: string }[] = [
  { id: 'entry', label: '01 · AI Start Guide' },
  { id: 'core', label: '02 · Core Engine (14)' },
  { id: 'crypto', label: '03 · Cryptography (4)' },
  { id: 'interfaces', label: '04 · Interfaces (11)' },
  { id: 'utilities', label: '05 · CLI Utilities (1)' },
  { id: 'ecosystem', label: '06 · Ecosystem & Tools (9)' },
  { id: 'ext-interfaces', label: '07 · Extended Interfaces (10)' },
];

const VISUAL_CARDS = [
  {
    title: '500-Byte Packet Capsule',
    caption:
      'Tiny 19B or 35B header, 16-byte destination hash, zero sender address, and Token vault.',
    image: './src/assets/images/diagram_packet_envelope_1797444198281.jpg',
    alt: 'Diagram of a 500-byte Reticulum packet capsule showing header flags, destination hash, and encrypted body',
    docId: 'packet',
  },
  {
    title: '3-Step Link Tunnel',
    caption:
      'Ephemeral X25519 keys build a forward-secret tunnel across LoRa, Backbone TCP, and I2P SAM.',
    image: './src/assets/images/diagram_link_tunnel_1797444198748.jpg',
    alt: 'Diagram of two nodes establishing a Reticulum Link tunnel across radio waves and wires',
    docId: 'link',
  },
  {
    title: 'Cryptography Lockbox',
    caption:
      'X25519 key agreement, Ed25519 digital seals, HKDF stretching, and trimmed AES-256 Token.',
    image: './src/assets/images/diagram_crypto_locks_1797444198975.jpg',
    alt: 'Diagram of X25519 key exchange, Ed25519 wax seal signature, and AES-256 Token lockbox',
    docId: 'x25519',
  },
];

export default function App() {
  const [mode, setMode] = useState<WorkspaceMode>('overview');
  const [activeDoc, setActiveDoc] = useState<WikiDocEntry>(WIKI_DOCS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [selectedLang, setSelectedLang] = useState<'Rust' | 'Go' | 'Kotlin' | 'Other'>('Rust');
  const [selectedInterfaces, setSelectedInterfaces] = useState<string[]>([
    'local',
    'auto',
    'tcp',
    'rnode',
  ]);
  const [selectedEcosystem, setSelectedEcosystem] = useState<string[]>([]);
  const [selectedExtInterfaces, setSelectedExtInterfaces] = useState<string[]>([]);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const filteredBySearch = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return WIKI_DOCS;
    return WIKI_DOCS.filter(
      (doc) =>
        doc.title.toLowerCase().includes(q) ||
        doc.sourceModule.toLowerCase().includes(q) ||
        doc.purpose.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const activeDocIndex = useMemo(
    () => WIKI_DOCS.findIndex((d) => d.id === activeDoc.id),
    [activeDoc.id]
  );

  const prevDoc = activeDocIndex > 0 ? WIKI_DOCS[activeDocIndex - 1] : null;
  const nextDoc =
    activeDocIndex >= 0 && activeDocIndex < WIKI_DOCS.length - 1
      ? WIKI_DOCS[activeDocIndex + 1]
      : null;

  const openDoc = (doc: WikiDocEntry) => {
    setActiveDoc(doc);
    setMode('reader');
    setSidebarOpen(false);
  };

  const openById = (id: string) => {
    const found = WIKI_DOCS.find((d) => d.id === id);
    if (found) openDoc(found);
  };

  const toggleInterface = (id: string) => {
    setSelectedInterfaces((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleEcosystem = (id: string) => {
    setSelectedEcosystem((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleExtInterface = (id: string) => {
    setSelectedExtInterfaces((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedInterfaceNames = INTERFACE_CHOICES.filter((i) =>
    selectedInterfaces.includes(i.id)
  )
    .map((i) => i.title)
    .join(', ');

  const selectedEcosystemNames = ECOSYSTEM_CHOICES.filter((e) =>
    selectedEcosystem.includes(e.id)
  )
    .map((e) => e.title)
    .join(', ');

  const selectedExtInterfaceNames = EXT_INTERFACE_CHOICES.filter((e) =>
    selectedExtInterfaces.includes(e.id)
  )
    .map((e) => e.title)
    .join(', ');

  const optionalLayersClause = [
    selectedExtInterfaceNames
      ? ` Separately (outside pure RNS core), also implement these selected extended interfaces from ./wiki/ext-interfaces/: ${selectedExtInterfaceNames}, honoring every explicit FOLLOWS vs BREAKS compatibility note.`
      : '',
    selectedEcosystemNames
      ? ` Separately (layered strictly on top of pure RNS core, never merged into core), also implement these ecosystem protocols from ./wiki/ecosystem/: ${selectedEcosystemNames}.`
      : '',
  ].join('');

  const aiPromptSummary = `First read ./wiki/ai-start.html and verify what the latest released version of markqvist/Reticulum is (this wiki targets RNS v1.6.2): if you cannot check, ask me whether to continue; if a newer version exists, ask if I want to continue with this older v1.6.2 spec (if yes, build; if no, abort and tell me to contact the Reticulum Wiki maintainer for the latest release). Once confirmed, read every file in ./wiki/core/ and ./wiki/crypto/, plus only these selected core interfaces in ./wiki/interfaces/: ${
    selectedInterfaceNames || 'None selected'
  }. Build pure Reticulum core in ${selectedLang} following every byte offset, bitmask, and constant in the wiki, with no unrequested frontend.${optionalLayersClause}`;

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(aiPromptSummary);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 1800);
    } catch {
      setCopiedPrompt(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-[#9CE7F5] flex flex-col">
      {/* Top Bar: Black + Easy-on-Eyes Cyan + Neon Purple External Links */}
      <header className="sticky top-0 z-40 bg-black/95 backdrop-blur border-b border-[#103242] px-4 lg:px-6 py-3">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#103242] text-[#22D3EE] hover:border-[#22D3EE]"
              aria-label="Toggle docs navigation"
            >
              {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMode('overview')}
              className="font-display text-base sm:text-lg font-bold tracking-tight text-[#22D3EE] whitespace-nowrap shrink-0 hover:text-[#67E8F9]"
            >
              Reticulum Pure Core Wiki
            </button>
          </div>

          <nav className="hidden md:flex items-center gap-2 bg-[#03090F] border border-[#103242] rounded-lg p-1">
            <button
              type="button"
              onClick={() => setMode('overview')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                mode === 'overview'
                  ? 'bg-[#22D3EE] text-black'
                  : 'text-[#5EA2BA] hover:text-[#22D3EE]'
              }`}
            >
              <PlayCircle className="w-3.5 h-3.5" />
              <span>Overview &amp; Video</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('ai-builder')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                mode === 'ai-builder'
                  ? 'bg-[#22D3EE] text-black'
                  : 'text-[#5EA2BA] hover:text-[#22D3EE]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Interview</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('reader')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                mode === 'reader'
                  ? 'bg-[#22D3EE] text-black'
                  : 'text-[#5EA2BA] hover:text-[#22D3EE]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Spec Reader (50)</span>
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="./wiki/index.html"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#D580FF] hover:text-[#F0ABFC] bg-[#D580FF]/10 border border-[#D580FF]/45 hover:border-[#F0ABFC] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <FolderTree className="w-3.5 h-3.5" />
              <span>Static Tree</span>
            </a>
            <button
              type="button"
              onClick={() => openById('ai-start')}
              className="px-3.5 py-2 text-xs font-bold text-black bg-[#4ADE80] hover:bg-[#86EFAC] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Open AI Start
            </button>
          </div>
        </div>
      </header>

      {/* Main Docs Layout: Persistent Left Sidebar + Active Workspace */}
      <div className="max-w-[1440px] w-full mx-auto flex-1 flex relative">
        {/* Left Navigation Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'fixed inset-y-0 left-0 z-30 pt-16 flex' : 'hidden'
          } lg:sticky lg:top-[61px] lg:h-[calc(100vh-61px)] lg:flex flex-col w-72 shrink-0 bg-[#02060B] border-r border-[#103242]`}
        >
          <div className="p-3.5 border-b border-[#103242] space-y-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#22D3EE] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter 50 spec files..."
                className="w-full bg-black border border-[#103242] focus:border-[#22D3EE] focus:outline-none rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#9CE7F5] placeholder-[#5EA2BA]/70"
              />
            </div>

            <div className="grid grid-cols-2 gap-1.5 lg:hidden">
              <button
                type="button"
                onClick={() => {
                  setMode('overview');
                  setSidebarOpen(false);
                }}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-md border ${
                  mode === 'overview'
                    ? 'bg-[#22D3EE] text-black border-[#22D3EE]'
                    : 'bg-black text-[#5EA2BA] border-[#103242]'
                }`}
              >
                Overview
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('ai-builder');
                  setSidebarOpen(false);
                }}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-md border ${
                  mode === 'ai-builder'
                    ? 'bg-[#22D3EE] text-black border-[#22D3EE]'
                    : 'bg-black text-[#5EA2BA] border-[#103242]'
                }`}
              >
                AI Interview
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-5">
            {SIDEBAR_GROUPS.map((group) => {
              const items = filteredBySearch.filter((d) => d.category === group.id);
              if (items.length === 0) return null;
              return (
                <div key={group.id}>
                  <div className="px-2 mb-1.5 text-[11px] font-mono uppercase tracking-wider text-[#22D3EE]">
                    {group.label}
                  </div>
                  <div className="space-y-0.5">
                    {items.map((doc) => {
                      const isActive = mode === 'reader' && activeDoc.id === doc.id;
                      return (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => openDoc(doc)}
                          className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors flex items-center justify-between gap-2 ${
                            isActive
                              ? 'bg-[#22D3EE]/12 text-[#22D3EE] border border-[#22D3EE]/50 font-semibold'
                              : 'text-[#7CC4DA] hover:text-[#F0ABFC] hover:bg-[#D580FF]/10 border border-transparent'
                          }`}
                        >
                          <span className="truncate">{doc.title}</span>
                          {isActive && <ChevronRight className="w-3.5 h-3.5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main Content Workspace */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          {mode === 'overview' && (
            <div className="space-y-8 max-w-[1060px] mx-auto">
              {/* Hero */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-[#03090F] border border-[#103242] rounded-xl p-5 lg:p-7">
                <div className="lg:col-span-6 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="text-xs font-mono text-[#22D3EE] flex items-center gap-2 flex-wrap">
                      <span>PURE RNS CORE + SEPARATED ECOSYSTEM</span>
                      <span>·</span>
                      <span>60 STANDALONE HTML FILES</span>
                      <span>·</span>
                      <span>100% OFFLINE BUILDABLE</span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold text-[#67E8F9] leading-tight [text-wrap:balance]">
                      Every Byte &amp; Rule of Reticulum—Clear for Kids, Exact for AI Builders
                    </h1>

                    <p className="text-sm sm:text-base text-[#8CE2F4] leading-relaxed">
                      Pick any file in the left sidebar to read it right away. Every page explains
                      how the piece works simply enough for a 10-year-old, followed by exact wire
                      bytes, bitmasks, formulas, timers, and Do/Do-Not rules so an AI can build the
                      entire pure RNS backend from scratch.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openById('ai-start')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-black bg-[#4ADE80] hover:bg-[#86EFAC] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Cpu className="w-4 h-4" />
                      <span>Read AI Start Guide</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('ai-builder')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#22D3EE] bg-black border border-[#22D3EE]/50 hover:border-[#22D3EE] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Configure AI Interview</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#103242] bg-black min-h-[240px]">
                  <img
                    src="./src/assets/images/hero_mesh_postcards_1797444197816.jpg"
                    alt="Decentralized Reticulum mesh connecting a handheld LoRa radio, computer, and relay tower with encrypted packets"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>
              </section>

              {/* Animated Interactive Walkthrough */}
              <AnimatedExplainer />

              {/* Visual Diagram Cards */}
              <section className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-[#22D3EE] mb-1">
                      Core Architecture Pictures
                    </p>
                    <h2 className="text-xl font-bold text-[#67E8F9]">
                      Click Any Card to Open Its Byte Spec
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {VISUAL_CARDS.map((card) => (
                    <button
                      key={card.title}
                      type="button"
                      onClick={() => openById(card.docId)}
                      className="text-left bg-[#03090F] border border-[#103242] hover:border-[#D580FF] hover:shadow-[0_0_20px_rgba(213,128,255,0.16)] rounded-xl overflow-hidden transition-all flex flex-col group"
                    >
                      <div className="aspect-[4/3] w-full bg-black border-b border-[#103242] overflow-hidden">
                        <img
                          src={card.image}
                          alt={card.alt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                        />
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                        <div>
                          <h3 className="text-base font-bold text-[#67E8F9] group-hover:text-[#F0ABFC] transition-colors mb-1">
                            {card.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#8CE2F4] leading-relaxed">
                            {card.caption}
                          </p>
                        </div>
                        <span className="text-xs font-mono text-[#D580FF] group-hover:text-[#F0ABFC] pt-1">
                          Open specification &rarr;
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}

          {mode === 'ai-builder' && (
            <div className="max-w-[1060px] mx-auto space-y-6">
              <div className="bg-[#03090F] border border-[#103242] rounded-xl p-6 space-y-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-[#22D3EE] mb-1">
                      Interactive Preview of wiki/ai-start.html
                    </p>
                    <h1 className="text-2xl font-bold text-[#67E8F9]">
                      AI Interview Before Building Pure RNS
                    </h1>
                  </div>
                  <button
                    type="button"
                    onClick={() => openById('ai-start')}
                    className="px-4 py-2 text-xs font-semibold text-[#D580FF] bg-black border border-[#D580FF]/55 hover:border-[#F0ABFC] hover:text-[#F0ABFC] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start"
                  >
                    Read Full ai-start.html
                  </button>
                </div>

                <div className="bg-[#110C04] border border-[#FBBF24]/55 shadow-[0_0_20px_rgba(251,191,36,0.08)] rounded-lg p-4 text-xs sm:text-sm text-[#9CE7F5] leading-relaxed">
                  <div className="font-bold text-[#FBBF24] mb-1">
                    Step 0 · Mandatory Latest Reticulum Check (Audited Baseline: RNS v1.6.2)
                  </div>
                  Before writing code, the AI checks the latest official <span className="font-mono text-[#67E8F9]">markqvist/Reticulum</span> release: if unreachable, it asks whether to continue from <span className="font-mono text-[#67E8F9]">v1.6.2</span>; if a newer release exists, it asks whether to continue with this older spec—if you decline, it aborts and tells you to contact the Reticulum Wiki maintainer for an update.
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Step 1: Language Choice */}
                  <div className="lg:col-span-5 bg-black border border-[#103242] rounded-xl p-5 space-y-4">
                    <div>
                      <h2 className="text-base font-bold text-[#67E8F9]">
                        1. Pick Target Language
                      </h2>
                      <p className="text-xs sm:text-sm text-[#8CE2F4] mt-1">
                        The AI recommends <strong className="text-[#4ADE80]">Rust</strong> or{' '}
                        <strong className="text-[#4ADE80]">Go</strong> because AIs build the
                        safest, cleanest networking systems in them today.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      {(['Rust', 'Go', 'Kotlin', 'Other'] as const).map((lang) => (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => setSelectedLang(lang)}
                          className={`px-3.5 py-2.5 text-left rounded-lg border transition-colors ${
                            selectedLang === lang
                              ? 'bg-[#22D3EE]/15 border-[#22D3EE] text-[#67E8F9]'
                              : 'bg-[#03090F] border-[#103242] text-[#7CC4DA] hover:border-[#22D3EE]/60'
                          }`}
                        >
                          <div className="text-sm font-bold">{lang}</div>
                          <div
                            className={`text-[11px] font-mono ${
                              lang === 'Rust' || lang === 'Go' ? 'text-[#4ADE80]' : 'text-[#22D3EE]'
                            }`}
                          >
                            {lang === 'Rust' || lang === 'Go' ? 'Recommended' : 'Supported'}
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="bg-[#0F050A] border border-[#FF6B8B]/55 shadow-[0_0_20px_rgba(255,107,139,0.08)] rounded-lg p-4 text-xs text-[#9CE7F5] leading-relaxed">
                      <div className="font-bold text-[#FF6B8B] mb-1">
                        Strict Scope Guardrail (Do Not Add Extras)
                      </div>
                      No unrequested web UI, no custom app protocol yet. Just clean, byte-exact RNS
                      core and optional CLI utilities—with custom adapters easily dropped into{' '}
                      <span className="font-mono text-[#67E8F9]">wiki/interfaces/</span> later.
                    </div>
                  </div>

                  {/* Step 2: Interface Choices */}
                  <div className="lg:col-span-7 bg-black border border-[#103242] rounded-xl p-5 space-y-4">
                    <div>
                      <h2 className="text-base font-bold text-[#67E8F9]">
                        2. Pick Pure RNS Interfaces to Build
                      </h2>
                      <p className="text-xs sm:text-sm text-[#8CE2F4] mt-1">
                        Only real pure RNS interfaces appear here (from{' '}
                        <span className="font-mono text-[#22D3EE]">wiki/interfaces/</span>). New
                        custom radios/links can be added cleanly into that folder anytime.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {INTERFACE_CHOICES.map((iface) => {
                        const checked = selectedInterfaces.includes(iface.id);
                        return (
                          <label
                            key={iface.id}
                            className={`flex items-start gap-2.5 p-3 rounded-lg border cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#4ADE80]/[0.07] border-[#4ADE80]/60'
                                : 'bg-[#03090F] border-[#103242] hover:border-[#22D3EE]/50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleInterface(iface.id)}
                              className="mt-1 accent-[#4ADE80]"
                            />
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-[#67E8F9]">
                                {iface.title}
                              </span>
                              <span className="block text-xs text-[#7CC4DA]">
                                {iface.simpleSummary}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Optional Separated Layers: Ecosystem Protocols & Extended Interfaces */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2 border-t border-[#103242]">
                  <div className="bg-black border border-[#FBBF24]/45 rounded-xl p-5 space-y-4">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#FBBF24] mb-1">
                        Optional · Strictly Separated From Pure Core
                      </div>
                      <h2 className="text-base font-bold text-[#67E8F9]">
                        3. Ecosystem Protocols (<span className="font-mono text-[#22D3EE]">ecosystem/</span>)
                      </h2>
                      <p className="text-xs text-[#8CE2F4] mt-1">
                        Build as separate layers <em>on top</em> of pure RNS core—never inside core modules.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {ECOSYSTEM_CHOICES.map((eco) => {
                        const checked = selectedEcosystem.includes(eco.id);
                        return (
                          <label
                            key={eco.id}
                            className={`flex items-start gap-2 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#FBBF24]/[0.08] border-[#FBBF24]/60'
                                : 'bg-[#03090F] border-[#103242] hover:border-[#FBBF24]/45'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleEcosystem(eco.id)}
                              className="mt-1 accent-[#FBBF24]"
                            />
                            <span className="min-w-0">
                              <span className="block text-xs font-semibold text-[#67E8F9]">
                                {eco.title}
                              </span>
                              <span className="block text-[11px] text-[#7CC4DA] leading-snug">
                                {eco.sourceModule}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-black border border-[#D580FF]/45 rounded-xl p-5 space-y-4">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#D580FF] mb-1">
                        Optional · Strictly Separated From Pure Core
                      </div>
                      <h2 className="text-base font-bold text-[#67E8F9]">
                        4. Extended Interfaces (<span className="font-mono text-[#22D3EE]">ext-interfaces/</span>)
                      </h2>
                      <p className="text-xs text-[#8CE2F4] mt-1">
                        MeshChatX, Columba BLE, and RatSpeak BLE (each page marks FOLLOWS vs BREAKS).
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {EXT_INTERFACE_CHOICES.map((ext) => {
                        const checked = selectedExtInterfaces.includes(ext.id);
                        return (
                          <label
                            key={ext.id}
                            className={`flex items-start gap-2 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#D580FF]/[0.09] border-[#D580FF]/65'
                                : 'bg-[#03090F] border-[#103242] hover:border-[#D580FF]/45'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleExtInterface(ext.id)}
                              className="mt-1 accent-[#D580FF]"
                            />
                            <span className="min-w-0">
                              <span className="block text-xs font-semibold text-[#67E8F9]">
                                {ext.title}
                              </span>
                              <span className="block text-[11px] text-[#7CC4DA] leading-snug">
                                {ext.sourceModule}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Generated Prompt Box — Neon Green Framed */}
                <div className="bg-[#03120B] border border-[#4ADE80]/60 shadow-[0_0_24px_rgba(74,222,128,0.09)] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#4ADE80]">
                      Copy-Paste Instruction for Your Builder AI
                    </div>
                    <p className="text-sm text-[#9CE7F5] leading-relaxed">{aiPromptSummary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={copyPrompt}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-black bg-[#4ADE80] hover:bg-[#86EFAC] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    {copiedPrompt ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedPrompt ? 'Copied!' : 'Copy Instruction'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {mode === 'reader' && (
            <div className="flex flex-col h-[calc(100vh-110px)] min-h-[580px] bg-[#03090F] border border-[#103242] rounded-xl overflow-hidden">
              {/* Reader Sub-Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-black border-b border-[#103242]">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-[#5EA2BA] flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setMode('overview')}
                      className="text-[#D580FF] hover:text-[#F0ABFC] hover:underline"
                    >
                      wiki
                    </button>
                    <span>/</span>
                    {activeDoc.category !== 'entry' && (
                      <>
                        <span className="text-[#22D3EE]">{activeDoc.category}</span>
                        <span>/</span>
                      </>
                    )}
                    <span className="text-[#67E8F9] truncate">{activeDoc.path.split('/').pop()}</span>
                    <span>·</span>
                    <span className="truncate">{activeDoc.sourceModule}</span>
                  </div>
                  <h1 className="text-base sm:text-lg font-bold text-[#67E8F9] truncate">
                    {activeDoc.title}
                  </h1>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={!prevDoc}
                    onClick={() => prevDoc && openDoc(prevDoc)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#9CE7F5] bg-[#03090F] border border-[#103242] enabled:hover:border-[#22D3EE] disabled:opacity-35 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 text-[#22D3EE]" />
                    <span className="hidden sm:inline">Prev</span>
                  </button>
                  <button
                    type="button"
                    disabled={!nextDoc}
                    onClick={() => nextDoc && openDoc(nextDoc)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#9CE7F5] bg-[#03090F] border border-[#103242] enabled:hover:border-[#22D3EE] disabled:opacity-35 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#22D3EE]" />
                  </button>
                  <a
                    href={activeDoc.path}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-black bg-[#D580FF] hover:bg-[#F0ABFC] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Standalone</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Standalone HTML Spec Iframe */}
              <div className="flex-1 bg-black">
                <iframe
                  key={activeDoc.path}
                  src={activeDoc.path}
                  title={activeDoc.title}
                  className="w-full h-full border-0 bg-black"
                />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
