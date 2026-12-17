type P = { className?: string };

export const GitHubIcon = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
  </svg>
);

export const LinkedInIcon = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z" />
  </svg>
);

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const MailIcon = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true" className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const ArrowRightIcon = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true" className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ArrowLeftIcon = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true" className={className}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const ExternalIcon = ({ className = "size-3.5" }: P) => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true" className={className}>
    <path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);

export const DownloadIcon = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true" className={className}>
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);

export const SearchIcon = ({ className = "size-6" }: P) => (
  <svg viewBox="0 0 24 24" {...stroke} strokeWidth={1.6} aria-hidden="true" className={className}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.2-4.2" />
  </svg>
);

export const CpuIcon = ({ className = "size-6" }: P) => (
  <svg viewBox="0 0 24 24" {...stroke} strokeWidth={1.6} aria-hidden="true" className={className}>
    <rect x="6" y="6" width="12" height="12" rx="2" />
    <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
    <path d="M9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3" />
  </svg>
);

export const SlidersIcon = ({ className = "size-6" }: P) => (
  <svg viewBox="0 0 24 24" {...stroke} strokeWidth={1.6} aria-hidden="true" className={className}>
    <path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1" />
    <circle cx="15" cy="6" r="2" />
    <circle cx="9" cy="12" r="2" />
    <circle cx="17" cy="18" r="2" />
  </svg>
);

export const MonitorIcon = ({ className = "size-6" }: P) => (
  <svg viewBox="0 0 24 24" {...stroke} strokeWidth={1.6} aria-hidden="true" className={className}>
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M8 20h8M12 16v4" />
  </svg>
);

export const LinkIcon = ({ className = "size-6" }: P) => (
  <svg viewBox="0 0 24 24" {...stroke} strokeWidth={1.6} aria-hidden="true" className={className}>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </svg>
);

export const GaugeIcon = ({ className = "size-6" }: P) => (
  <svg viewBox="0 0 24 24" {...stroke} strokeWidth={1.6} aria-hidden="true" className={className}>
    <path d="M4.5 18a9 9 0 1 1 15 0" />
    <path d="m12 14 4-5" />
    <circle cx="12" cy="14" r="1.2" />
  </svg>
);

export const MenuIcon =({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true" className={className}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = ({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true" className={className}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
