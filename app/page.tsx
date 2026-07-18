"use client";

import { useEffect, useState } from "react";

const W = 16;
const H = 12;
const PALETTE = ["#8b7cf6", "#a99cff", "#3dd68c", "#f5c044", "#f4efe4", "#e6a4c4", "#7cc7f6", "#121b2c"];
const NEIGHBORS = ["fern", "quiltmaker", "sunday_paints"];

export default function Home() {
  const [cells, setCells] = useState<string[]>([]);
  const [color, setColor] = useState(PALETTE[0]);
  const [painting, setPainting] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const s = localStorage.getItem("cc.cells");
      setCells(s ? (JSON.parse(s) as string[]) : Array(W * H).fill(""));
    } catch {
      setCells(Array(W * H).fill(""));
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem("cc.cells", JSON.stringify(cells));
  }, [cells, loaded]);

  function paint(i: number) {
    setCells((c) => {
      const n = [...c];
      n[i] = n[i] === color ? "" : color;
      return n;
    });
  }

  const filled = cells.filter(Boolean).length;
  const pct = Math.round((filled / (W * H)) * 100);

  if (!loaded) return null;

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-5 py-8">
      <header className="mb-8 flex items-baseline justify-between">
        <div>
          <span className="font-mono text-sm font-bold tracking-[0.18em]">COZY CANVAS</span>{" "}
          <span className="ml-2 text-xs text-mut">by Smart AI Automations</span>
        </div>
        <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-mut">
          <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-good" />
          {NEIGHBORS.length} neighbors coloring
        </span>
      </header>

      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mut">
        r/place energy, <span className="text-violet-bright">herbal tea pace</span> — no timers, no
        turf wars
      </p>

      <main className="mt-4 flex-1">
        <div className="rise-in rounded-lg border border-line bg-surface p-5">
          <div
            className="grid touch-none select-none gap-[3px]"
            style={{ gridTemplateColumns: `repeat(${W}, minmax(0, 1fr))` }}
            onPointerDown={() => setPainting(true)}
            onPointerUp={() => setPainting(false)}
            onPointerLeave={() => setPainting(false)}
          >
            {cells.map((c, i) => (
              <button
                key={i}
                aria-label={`cell ${i}`}
                onClick={() => paint(i)}
                onPointerEnter={() => painting && paint(i)}
                className="aspect-square rounded-[2px] border border-line/40 transition-colors"
                style={{ background: c || "var(--color-raised)" }}
              />
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              {PALETTE.map((p) => (
                <button
                  key={p}
                  onClick={() => setColor(p)}
                  aria-label={`color ${p}`}
                  className={`h-7 w-7 rounded-full border-2 ${
                    color === p ? "border-ink" : "border-line"
                  }`}
                  style={{ background: p }}
                />
              ))}
            </div>
            <span className="font-mono text-xs text-sec">{pct}% colored</span>
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-line bg-surface p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mut">
            around the table
          </p>
          <div className="mt-1">
            {NEIGHBORS.map((n, i) => (
              <div className="ledger-row" key={n}>
                <span className="text-violet-bright">◆</span>
                <span className="text-sec">
                  @{n} {i === 0 ? "is shading the top corner" : i === 1 ? "brought a new palette" : "just said the sunset looks nice"}
                </span>
                <span className="font-mono text-xs text-mut">{i + 2}m</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-mut">
            (Presence is staged in this prototype — the real thing would sync gently, a few cells a
            minute.)
          </p>
        </div>
      </main>

      <footer className="mt-12 border-t border-line pt-4 text-xs text-mut">
        Prototype — demo data only, nothing is saved to a server. Inspired by{" "}
        <a
          className="underline hover:text-sec"
          href="https://www.reddit.com/r/AppIdeas/comments/1uxo4k7/app_idea_a_cozy_multiplayer_coloring_app_think/"
        >
          this r/AppIdeas post
        </a>
        .
      </footer>
    </div>
  );
}
