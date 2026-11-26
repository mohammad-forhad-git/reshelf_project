// Simple line icons. They take the current text colour.

function Svg({ size = 24, children, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function SearchIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.2-4.2" />
    </Svg>
  );
}

export function HeartIcon({ filled = false, ...props }) {
  return (
    <Svg {...props} fill={filled ? "currentColor" : "none"}>
      <path d="M12 20s-7.2-4.3-8.9-8.8C1.9 7.9 4.1 4.6 7.4 4.6c1.9 0 3.5 1 4.6 2.6 1.1-1.6 2.7-2.6 4.6-2.6 3.3 0 5.5 3.3 4.3 6.6C19.2 15.7 12 20 12 20Z" />
    </Svg>
  );
}

export function BagIcon(props) {
  return (
    <Svg {...props}>
      <path d="M5.2 8h13.6l-1 12a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5.2 8Z" />
      <path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" />
    </Svg>
  );
}

export function MenuIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  );
}

export function CloseIcon(props) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  );
}

export function FilterIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 6.5h16M7 12h10M10 17.5h4" />
    </Svg>
  );
}

export function TruckIcon(props) {
  return (
    <Svg {...props}>
      <path d="M2.5 6.5h11v9h-11z" />
      <path d="M13.5 9.5h3.8l3.2 3.4v2.6h-7" />
      <circle cx="6.5" cy="17.6" r="1.7" />
      <circle cx="17" cy="17.6" r="1.7" />
    </Svg>
  );
}

export function CashIcon(props) {
  return (
    <Svg {...props}>
      <rect x="2.5" y="6" width="19" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M6 9.5h.01M18 14.5h.01" />
    </Svg>
  );
}

export function GradeIcon(props) {
  return (
    <Svg {...props}>
      <path d="M6 3.5h8.5l3.5 3.5v12.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1Z" />
      <path d="m8.5 13.2 2.3 2.3 4.7-5" />
    </Svg>
  );
}

export function TagIcon(props) {
  return (
    <Svg {...props}>
      <path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.3 7.3a1 1 0 0 1-1.4 0L3.5 12.2Z" />
      <circle cx="8" cy="8" r="1.5" />
    </Svg>
  );
}

export function LoopIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4.5 11a7.5 7.5 0 0 1 13-4.5L19.5 8.5" />
      <path d="M19.5 4.5v4h-4" />
      <path d="M19.5 13a7.5 7.5 0 0 1-13 4.5L4.5 15.5" />
      <path d="M4.5 19.5v-4h4" />
    </Svg>
  );
}

export function CheckIcon(props) {
  return (
    <Svg {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Svg>
  );
}

export function PlusIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 5v14M5 12h14" />
    </Svg>
  );
}

export function MinusIcon(props) {
  return (
    <Svg {...props}>
      <path d="M5 12h14" />
    </Svg>
  );
}

export function TrashIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4.5 7h15M10 11v6M14 11v6M6.2 7l.9 12.6a1 1 0 0 0 1 .9h7.8a1 1 0 0 0 1-.9L17.8 7M9 7V4.5h6V7" />
    </Svg>
  );
}

export function PhoneIcon(props) {
  return (
    <Svg {...props}>
      <path d="M6.6 3.5h2.6l1.4 4-2 1.3a11 11 0 0 0 6.6 6.6l1.3-2 4 1.4v2.6a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
    </Svg>
  );
}

export function MailIcon(props) {
  return (
    <Svg {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </Svg>
  );
}

export function PinIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </Svg>
  );
}

export function ClockIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Svg>
  );
}

export function ChatIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4.5 19.5l1.2-3.6a8 8 0 1 1 2.7 2.7L4.5 19.5Z" />
    </Svg>
  );
}

export function BookOpenIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 6.5C10 5 7.5 4.5 3.5 4.5v13c4 0 6.5.5 8.5 2 2-1.5 4.5-2 8.5-2v-13c-4 0-6.5.5-8.5 2Z" />
      <path d="M12 6.5v13" />
    </Svg>
  );
}

// The shop's mark: two books standing and one leaning on a shelf.
// The dark parts use the current text colour, so it works on light
// and dark backgrounds.
export function LogoMark({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect x="4" y="8" width="6" height="20" rx="1" fill="#2643A5" />
      <rect x="11" y="4" width="6" height="24" rx="1" fill="#C8372D" />
      <rect x="21" y="6" width="6" height="22" rx="1" fill="currentColor" transform="rotate(-10.5 21 28)" />
      <rect x="2" y="28" width="28" height="2.6" rx="1" fill="currentColor" />
    </svg>
  );
}
