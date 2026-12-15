/** Ocean-100 slot for photos the client has not supplied yet (listed in TODO.md). */
export function ImagePlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`box-border flex w-full items-center justify-center bg-ocean-100 p-4 text-center text-small text-ocean-600 ${className}`}
    >
      {label}
    </div>
  );
}
