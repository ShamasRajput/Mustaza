/**
 * Browser-window frame for real product screenshots. The inner surface is
 * white so light UI screenshots of different proportions sit flush.
 */
export function ScreenFrame({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-[16px] bg-[linear-gradient(160deg,rgba(157,182,255,0.5),rgba(143,169,255,0.12)_60%)] p-px shadow-[0_40px_90px_-40px_rgba(31,85,245,0.55)] ${className}`}
    >
      <div className="overflow-hidden rounded-[15px] bg-[#0c1739]">
        <div className="flex items-center gap-3 px-4 py-2.5">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </span>
          <span className="truncate rounded-md bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-muted">{label}</span>
        </div>
        <div className="relative bg-white">{children}</div>
      </div>
    </div>
  );
}
