/* Custom tooth-themed logos for each treatment.
   Same props contract as lucide icons (`size` + `style`), color via currentColor. */

interface IconProps {
  size?: number;
  style?: React.CSSProperties;
  className?: string;
}

const TOOTH =
  "M12 5.3C10.9 3.9 9.4 3 7.9 3 5 3 3.4 5.2 3.8 8c.4 2.5 1.4 4.6 2.4 8 .4 1.5 2.1 1.5 2.5 0l.7-2.4c.3-1.1 1.2-1.9 2.6-1.9s2.3.8 2.6 1.9l.7 2.4c.4 1.5 2.1 1.5 2.5 0 1-3.4 2-5.5 2.4-8 .4-2.8-1.2-5-4.1-5-1.5 0-3 .9-4.1 2.3z";

function Svg({ size = 24, style, className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      className={className}
    >
      {children}
    </svg>
  );
}

/* Tooth with a sparkle — whitening */
export function WhiteningIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <g transform="translate(-0.5 2.5) scale(0.82)">
        <path d={TOOTH} vectorEffect="non-scaling-stroke" />
      </g>
      <path d="M18.5 2.5v4M16.5 4.5h4" />
    </Svg>
  );
}

/* Crown on a threaded screw post — implants */
export function ImplantIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M8.5 3h7l-.8 4.5H9.3L8.5 3z" />
      <path d="M10.2 7.5h3.6l-.7 10.2a1.1 1.1 0 0 1-2.2 0L10.2 7.5z" />
      <path d="M10.6 10.5h2.8M10.8 13.2h2.4M11 15.9h2" />
    </Svg>
  );
}

/* Segmented dental arch tray — invisible aligners */
export function AlignerIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4.5 16.5c0-6.6 3.4-10.5 7.5-10.5s7.5 3.9 7.5 10.5" />
      <path d="M8 16.5c0-4 1.8-6.8 4-6.8s4 2.8 4 6.8" />
      <path d="M4.5 16.5H8M16 16.5h3.5" />
      <path d="M12 6v3.7M7.3 7.9l2.2 2.9M16.7 7.9l-2.2 2.9" />
    </Svg>
  );
}

/* Tooth with a shine highlight — porcelain veneers */
export function VeneerIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d={TOOTH} />
      <path d="M9.5 7l-2 2M12 6.5l-3.5 3.5" />
    </Svg>
  );
}

/* Gum line wave over two teeth — gum contouring */
export function GumIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3.5 8.5c1.4-1.8 2.8-1.8 4.2 0s2.9 1.8 4.3 0 2.9-1.8 4.3 0 2.8 1.8 4.2 0" />
      <path d="M8 9.5v3.5a2 2 0 0 0 4 0V9.7" />
      <path d="M13 9.7v3.3a2 2 0 0 0 4 0V9.5" />
    </Svg>
  );
}

/* Large and small tooth together — family dentistry */
export function FamilyIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <g transform="translate(-2.2 3.5) scale(0.72)">
        <path d={TOOTH} vectorEffect="non-scaling-stroke" />
      </g>
      <g transform="translate(10.5 9.5) scale(0.45)">
        <path d={TOOTH} vectorEffect="non-scaling-stroke" />
      </g>
    </Svg>
  );
}

/* Tooth with forceps grip — extraction */
export function ExtractionIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <g transform="translate(1.5 1) scale(0.72)">
        <path d={TOOTH} vectorEffect="non-scaling-stroke" />
      </g>
      <path d="M14 8l6 10M16.2 7.2l5.5 9.5" />
      <path d="M14.8 10.5h3.2" />
    </Svg>
  );
}

/* Cross-section tooth with canal — root canal (RCT) */
export function RctIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d={TOOTH} />
      <path d="M12 7.5v7" />
      <path d="M10.2 11.5c.6 1.2 1.2 2 1.8 2s1.2-.8 1.8-2" />
      <circle cx="12" cy="9.2" r="1.1" fill="currentColor" stroke="none" />
    </Svg>
  );
}

/* Two crowns linked by a pontic — dental bridge */
export function BridgeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3.5 8.5h4.2v7.5a1.5 1.5 0 0 1-3 0V8.5" />
      <path d="M16.3 8.5h4.2v7.5a1.5 1.5 0 0 1-3 0V8.5" />
      <path d="M7.7 9.5h8.6" />
      <path d="M9.5 9.5v4.2a1.3 1.3 0 0 0 2.6 0V9.5M12.9 9.5v4.2a1.3 1.3 0 0 0 2.6 0V9.5" />
      <path d="M3.5 8.5c0-2 1-3.2 2.1-3.2s2.1 1.2 2.1 3.2" />
      <path d="M16.3 8.5c0-2 1-3.2 2.1-3.2s2.1 1.2 2.1 3.2" />
    </Svg>
  );
}

/* Braces brackets on an arch — orthodontic treatment */
export function OrthoIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 14c0-5.5 3.2-9 8-9s8 3.5 8 9" />
      <path d="M5.5 14h13" />
      <rect x="6.2" y="11.8" width="2.4" height="3.2" rx="0.4" />
      <rect x="10.8" y="11.8" width="2.4" height="3.2" rx="0.4" />
      <rect x="15.4" y="11.8" width="2.4" height="3.2" rx="0.4" />
      <path d="M8.6 13.4h2.2M13.2 13.4h2.2" />
    </Svg>
  );
}
