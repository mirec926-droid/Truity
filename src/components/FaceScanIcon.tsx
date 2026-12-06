interface IconProps {
  className?: string;
  scanning?: boolean;
}

/**
 * Crisp inline SVG face recognition (biometric) icon.
 * When `scanning` is true, a horizontal scan line animates across the face frame.
 */
export function FaceScanIcon({ className = 'h-6 w-6', scanning = false }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Corner brackets — face detection frame */}
      <path d="M6 14V10a4 4 0 0 1 4-4h4" />
      <path d="M34 6h4a4 4 0 0 1 4 4v4" />
      <path d="M42 34v4a4 4 0 0 1-4 4h-4" />
      <path d="M14 42h-4a4 4 0 0 1-4-4v-4" />

      {/* Face landmarks */}
      <circle cx="18" cy="20" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="30" cy="20" r="1.4" fill="currentColor" stroke="none" />
      <path d="M19.5 30c1.5 1.6 3 2.2 4.5 2.2s3-0.6 4.5-2.2" />

      {scanning && (
        <line
          x1="10"
          y1="24"
          x2="38"
          y2="24"
          stroke="currentColor"
          strokeWidth={1.25}
          className="animate-scan"
          style={{ transformOrigin: 'center' }}
        />
      )}
    </svg>
  );
}

/** Shield-check security icon used in the security matrix headers. */
export function ShieldKeyIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
      <circle cx="12" cy="11" r="1.6" fill="currentColor" stroke="none" />
      <path d="M12 12.6V15" />
    </svg>
  );
}
