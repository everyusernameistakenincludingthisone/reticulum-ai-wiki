import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';

interface Stage {
  id: number;
  title: string;
  subtitle: string;
  narration: string;
  specRule: string;
  durationSec: number;
}

const STAGES: Stage[] = [
  {
    id: 0,
    title: '01. The 500-Byte Postcard',
    subtitle: 'How a single message travels with zero return address',
    narration:
      'Your device locks the message with an ephemeral X25519 key and writes only the 16-byte Destination Hash on the front. Relays pass it along without ever seeing who sent it.',
    specRule: 'MTU: 500B · Dest Hash: 16B · Header: 19B or 35B · Token overhead: 48B',
    durationSec: 7,
  },
  {
    id: 1,
    title: '02. Teaching the Mesh (Announce)',
    subtitle: 'How nodes learn paths without any central map server',
    narration:
      'A node solves a tiny Proof-of-Work Stamp and broadcasts an Ed25519-signed Announce. Relays verify the seal, remember the next hop, and obey a strict 2% bandwidth cap.',
    specRule: 'Announce cap: 2% bitrate · Max hops: 128 · Timestamp: random_blob[5:10]',
    durationSec: 7,
  },
  {
    id: 2,
    title: '03. The 3-Step Secret Tunnel (Link)',
    subtitle: 'Clicking together a forward-secret walkie-talkie across mixed hops',
    narration:
      'Three packets—Link Request, Link Proof, and RTT Ready—establish a forward-secret session across LoRa radio, Backbone TCP, and I2P SAM. Callers stay anonymous by default.',
    specRule: '3-packet ECDH handshake · Default Link MDU: 431B · Keeps Link ID stripped of 3B MTU',
    durationSec: 7,
  },
  {
    id: 3,
    title: '04. Channels, Streams & Big Files',
    subtitle: 'Sending numbered cards, smooth streams, and compressed puzzle files',
    narration:
      'Inside an active Link, Channel numbers small messages in order, Buffer pours continuous streams, and Resource compresses large files into 4-byte-verified puzzle pieces.',
    specRule: 'Channel overhead: 6B · Buffer stream ID: 0..16383 · Resource segment: 1 MB - 1',
    durationSec: 7,
  },
];

export function AnimatedExplainer() {
  const [stageIndex, setStageIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState<0.75 | 1 | 1.5>(1);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const stage = STAGES[stageIndex];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setProgress((prev) => {
        const next = prev + (dt * speed) / stage.durationSec;
        if (next >= 1) {
          setStageIndex((s) => (s + 1) % STAGES.length);
          return 0;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, speed, stage.durationSec]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 760;
    const height = 400;
    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Pure Black Background with subtle cyan technical grid
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 32; x < width; x += 38) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 32; y < height; y += 38) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const nodes = [
      { x: 110, y: 210, label: 'Your LoRa Node', sub: 'RNode · 500B MTU', color: '#00F0FF' },
      { x: 300, y: 115, label: 'Relay A', sub: 'Transport · HEADER_2', color: '#22D3EE' },
      { x: 485, y: 272, label: 'Backbone Hub', sub: 'TCP / I2P SAM', color: '#67E8F9' },
      { x: 650, y: 180, label: 'Friend Node', sub: '16B Dest Hash', color: '#00FF9D' },
    ];

    const drawLinkLine = (
      a: { x: number; y: number },
      b: { x: number; y: number },
      label: string,
      active: boolean,
      emerald = false
    ) => {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = active
        ? emerald
          ? 'rgba(0, 255, 157, 0.9)'
          : 'rgba(0, 240, 255, 0.9)'
        : 'rgba(0, 240, 255, 0.22)';
      ctx.lineWidth = active ? 2.5 : 1.5;
      if (!active) ctx.setLineDash([6, 6]);
      ctx.stroke();
      ctx.restore();

      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2 - 11;
      ctx.fillStyle = '#8FB8CC';
      ctx.font = '500 11px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, mx, my);
    };

    const isTunnel = stageIndex === 2 || stageIndex === 3;
    drawLinkLine(nodes[0], nodes[1], 'LoRa Radio', true, isTunnel);
    drawLinkLine(nodes[1], nodes[2], 'Backbone TCP', stageIndex !== 0 || progress > 0.25, isTunnel);
    drawLinkLine(nodes[2], nodes[3], 'I2P / Local', stageIndex !== 0 || progress > 0.55, isTunnel);

    if (stageIndex === 1) {
      const waveRadius = (progress * 440) % 240;
      [0, 80, 160].forEach((offset) => {
        const r = (waveRadius + offset) % 240;
        const alpha = Math.max(0, 1 - r / 240) * 0.65;
        ctx.beginPath();
        ctx.arc(nodes[3].x, nodes[3].y, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    }

    nodes.forEach((n, idx) => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, 26, 0, Math.PI * 2);
      ctx.fillStyle = '#060B12';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = n.color;
      ctx.stroke();

      ctx.fillStyle = n.color;
      ctx.font = '600 12px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`N${idx + 1}`, n.x, n.y + 4);

      ctx.fillStyle = '#67E8F9';
      ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(n.label, n.x, n.y + 44);

      ctx.fillStyle = '#38BDF8';
      ctx.font = '400 11px "IBM Plex Mono", monospace';
      ctx.fillText(n.sub, n.x, n.y + 60);
    });

    const lerpPoint = (a: { x: number; y: number }, b: { x: number; y: number }, t: number) => ({
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
    });

    const pathPoint = (t: number) => {
      if (t < 0.333) return lerpPoint(nodes[0], nodes[1], t / 0.333);
      if (t < 0.666) return lerpPoint(nodes[1], nodes[2], (t - 0.333) / 0.333);
      return lerpPoint(nodes[2], nodes[3], (t - 0.666) / 0.334);
    };

    const drawPacketBadge = (x: number, y: number, title: string, accent: string) => {
      ctx.save();
      ctx.fillStyle = accent;
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x - 50, y - 18, 100, 36, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#000000';
      ctx.font = '700 11px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(title, x, y + 4);
      ctx.restore();
    };

    if (stageIndex === 0) {
      if (progress < 0.72) {
        const pt = pathPoint(progress / 0.72);
        const hdr =
          progress / 0.72 < 0.33 || progress / 0.72 > 0.66 ? 'HDR_1 500B' : 'HDR_2 +RELAY';
        drawPacketBadge(pt.x, pt.y, hdr, '#22D3EE');
      } else {
        const backT = 1 - (progress - 0.72) / 0.28;
        const pt = pathPoint(backT);
        drawPacketBadge(pt.x, pt.y, 'PROOF 64/96B', '#4ADE80');
      }
    } else if (stageIndex === 1) {
      const pt = pathPoint(1 - progress);
      drawPacketBadge(pt.x, pt.y, 'ANNOUNCE+POW', '#22D3EE');
    } else if (stageIndex === 2) {
      if (progress < 0.35) {
        const pt = pathPoint(progress / 0.35);
        drawPacketBadge(pt.x, pt.y, '1. LINKREQ', '#22D3EE');
      } else if (progress < 0.7) {
        const pt = pathPoint(1 - (progress - 0.35) / 0.35);
        drawPacketBadge(pt.x, pt.y, '2. LRPROOF', '#4ADE80');
      } else {
        const pt = pathPoint((progress - 0.7) / 0.3);
        drawPacketBadge(pt.x, pt.y, '3. LRRTT', '#D580FF');
      }
    } else {
      [0, 0.25, 0.5, 0.75].forEach((offset, idx) => {
        const t = (progress + offset) % 1;
        const pt = pathPoint(t);
        drawPacketBadge(pt.x, pt.y, `PART #${idx + 1}`, idx % 2 === 0 ? '#22D3EE' : '#4ADE80');
      });
    }

    ctx.fillStyle = '#03090F';
    ctx.fillRect(16, height - 46, width - 32, 32);
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.35)';
    ctx.strokeRect(16, height - 46, width - 32, 32);
    ctx.fillStyle = '#9CE7F5';
    ctx.font = '500 12px "IBM Plex Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`Chapter ${stageIndex + 1} / ${STAGES.length} · ${stage.title}`, 28, height - 26);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#4ADE80';
    ctx.fillText(`${Math.round(progress * 100)}%`, width - 28, height - 26);
  }, [stageIndex, progress, stage.title]);

  const selectStage = (idx: number) => {
    setStageIndex(idx);
    setProgress(0);
  };

  return (
    <section
      id="animated-guide"
      className="bg-[#03090F] border border-[#103242] rounded-xl p-5 lg:p-6 space-y-5"
      aria-labelledby="animated-guide-heading"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-[#22D3EE] mb-1">
            Interactive Packet Animation
          </p>
          <h2 id="animated-guide-heading" className="text-xl lg:text-2xl font-bold text-[#67E8F9]">
            Watch How Reticulum Moves Packets Step by Step
          </h2>
        </div>
        <div className="flex items-center gap-1 p-1 bg-black border border-[#103242] rounded-lg self-start">
          {([0.75, 1, 1.5] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSpeed(s)}
              className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                speed === s
                  ? 'bg-[#22D3EE] text-black font-bold'
                  : 'text-[#5EA2BA] hover:text-[#22D3EE]'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-8 flex flex-col gap-3">
          <div className="rounded-xl overflow-hidden border border-[#103242] bg-black">
            <canvas
              ref={canvasRef}
              className="w-full h-auto block"
              aria-label={`Animated diagram for ${stage.title}`}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 bg-black border border-[#103242] rounded-lg px-4 py-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-black bg-[#4ADE80] hover:bg-[#86EFAC] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
              >
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{playing ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={() => selectStage((stageIndex - 1 + STAGES.length) % STAGES.length)}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#9CE7F5] bg-[#03090F] border border-[#103242] hover:border-[#22D3EE] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                aria-label="Previous chapter"
              >
                <SkipBack className="w-3.5 h-3.5 text-[#22D3EE]" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => selectStage((stageIndex + 1) % STAGES.length)}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#9CE7F5] bg-[#03090F] border border-[#103242] hover:border-[#22D3EE] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                aria-label="Next chapter"
              >
                <span>Next</span>
                <SkipForward className="w-3.5 h-3.5 text-[#22D3EE]" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setProgress(0);
                  setPlaying(true);
                }}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#9CE7F5] bg-[#03090F] border border-[#103242] hover:border-[#22D3EE] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                aria-label="Restart chapter"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#22D3EE]" />
                <span>Reset</span>
              </button>
            </div>

            <label className="flex items-center gap-3 text-xs text-[#5EA2BA] flex-1 min-w-[160px] max-w-[240px]">
              <span className="whitespace-nowrap shrink-0 font-mono text-[#4ADE80]">
                {Math.round(progress * 100)}%
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(progress * 100)}
                onChange={(e) => {
                  setPlaying(false);
                  setProgress(Number(e.target.value) / 100);
                }}
                className="w-full accent-[#22D3EE] cursor-pointer"
              />
            </label>
          </div>
        </div>

        <div className="xl:col-span-4 flex flex-col justify-between gap-4 bg-black border border-[#103242] rounded-xl p-4">
          <div className="space-y-2">
            {STAGES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectStage(idx)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors ${
                  idx === stageIndex
                    ? 'bg-[#03090F] border-[#22D3EE] text-[#67E8F9]'
                    : 'bg-transparent border-[#103242]/60 text-[#5EA2BA] hover:border-[#22D3EE]/60 hover:text-[#9CE7F5]'
                }`}
              >
                <div className="text-sm font-semibold">{item.title}</div>
                <div className="text-xs text-[#5EA2BA] mt-0.5">{item.subtitle}</div>
              </button>
            ))}
          </div>

          <div className="bg-[#061210] border border-[#4ADE80]/45 shadow-[0_0_20px_rgba(74,222,128,0.07)] rounded-lg p-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#4ADE80] mb-1.5">
              How It Works
            </div>
            <p className="text-sm text-[#9CE7F5] leading-relaxed mb-3">{stage.narration}</p>
            <div className="pt-2.5 border-t border-[#4ADE80]/25 text-xs font-mono text-[#67E8F9]">
              {stage.specRule}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
