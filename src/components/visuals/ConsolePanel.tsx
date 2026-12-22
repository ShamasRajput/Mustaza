/**
 * Dark-hero frame: a software "compliance console" panel. Hairline gradient
 * border, faint ledger grid, channel header, soft light behind it. The base
 * fades so the panel can rise out of the horizon line below it.
 */
const FADE = "linear-gradient(to bottom, #000 80%, transparent 100%)";

export function ConsolePanel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* glow behind the panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-[25%] -top-[15%] bottom-0"
        style={{
          background:
            "radial-gradient(45% 35% at 60% 20%, rgba(79,123,255,0.16), transparent 70%), radial-gradient(55% 50% at 40% 65%, rgba(61,107,255,0.24), transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      <div className="relative h-full" style={{ WebkitMaskImage: FADE, maskImage: FADE }}>
        {/* gradient hairline border */}
        <div className="h-full rounded-[22px] bg-[linear-gradient(160deg,rgba(157,182,255,0.55),rgba(143,169,255,0.25)_35%,rgba(143,169,255,0.08)_70%)] p-px">
          <div className="relative flex h-full flex-col overflow-hidden rounded-[21px] bg-[linear-gradient(180deg,#0f1d4a_0%,#0a1638_45%,#071030_100%)]">
            {/* ledger grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(166,179,214,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(166,179,214,0.06) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
                maskImage: "radial-gradient(80% 70% at 50% 35%, #000, transparent)",
                WebkitMaskImage: "radial-gradient(80% 70% at 50% 35%, #000, transparent)",
              }}
            />

            {/* header */}
            <div className="relative flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
              <span className="inline-flex min-w-0 items-center gap-2 whitespace-nowrap font-mono text-[10.5px] uppercase tracking-[0.05em] text-[#a6b3d6]">
                <span className="h-1.5 w-1.5 flex-none rounded-full bg-[#6ee7b7] shadow-[0_0_8px_#6ee7b7]" />
                <span className="truncate">Invoice reporting</span>
              </span>
              <span className="flex flex-none gap-1.5 font-mono text-[10px]">
                <span className="rounded-md border border-[#8fa9ff]/30 px-1.5 py-0.5 text-[#b3c5ff]">FBR</span>
                <span className="rounded-md border border-[#38bdf8]/30 px-1.5 py-0.5 text-[#7dd3fc]">SRB</span>
                <span className="rounded-md border border-[#34d399]/30 px-1.5 py-0.5 text-[#6ee7b7]">FTA</span>
              </span>
            </div>

            <div className="relative flex-1">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
