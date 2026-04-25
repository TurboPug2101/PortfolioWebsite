export default function NowDivider({ label }: { label: string }) {
  return (
    <div
      role="separator"
      aria-label={`Now: ${label}`}
      className="grid grid-cols-[80px_32px_1fr] md:grid-cols-[120px_32px_1fr] gap-x-3 md:gap-x-6 my-2"
    >
      <div />
      <div className="relative w-[32px] h-[20px]" aria-hidden>
        <span
          className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0"
          style={{ width: 1, borderLeft: '1px solid var(--rule)' }}
        />
        <span
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            top: 8,
            width: 5,
            height: 5,
            background: 'var(--terracotta)',
            transform: 'translateX(-50%)',
          }}
        />
      </div>
      <div className="flex items-center gap-3 h-[20px]">
        <span
          aria-hidden
          className="block"
          style={{ width: 24, height: 1, background: 'var(--terracotta)' }}
        />
        <span
          className="label-mono"
          style={{ color: 'var(--terracotta)', whiteSpace: 'nowrap' }}
        >
          NOW · {label}
        </span>
        <span
          aria-hidden
          className="block flex-1"
          style={{
            height: 1,
            borderTop: '1px dashed var(--terracotta)',
            opacity: 0.5,
          }}
        />
      </div>
    </div>
  );
}
