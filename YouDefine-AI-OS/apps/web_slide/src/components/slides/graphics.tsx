import type { GraphicId } from "@/lib/types";

export function Graphic({ id, className }: { id: GraphicId; className?: string }) {
  const common = {
    viewBox: "0 0 120 120",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: ["block", className].filter(Boolean).join(" "),
    "aria-hidden": true,
  };

  switch (id) {
    case "quadcopter":
      return (
        <svg {...common}>
          <circle cx="28" cy="28" r="14" />
          <circle cx="92" cy="28" r="14" />
          <circle cx="28" cy="92" r="14" />
          <circle cx="92" cy="92" r="14" />
          <path d="M40 40 L54 54 M80 40 L66 54 M40 80 L54 66 M80 80 L66 66" />
          <rect x="48" y="48" width="24" height="24" rx="7" />
        </svg>
      );
    case "blocks":
      return (
        <svg {...common}>
          <rect x="18" y="22" width="70" height="22" rx="8" />
          <rect x="30" y="50" width="72" height="22" rx="8" />
          <rect x="18" y="78" width="64" height="22" rx="8" />
        </svg>
      );
    case "avatar":
      return (
        <svg {...common}>
          <circle cx="60" cy="40" r="16" />
          <path d="M28 98c4-20 16-30 32-30s28 10 32 30" />
          <path d="M92 28l4-8M96 36l8-2" />
          <path d="M24 34l-6-4M28 42l-8 2" />
        </svg>
      );
    case "campus":
      return (
        <svg {...common}>
          <path d="M16 96 H104" />
          <path d="M24 96 V62 H48 V96" />
          <path d="M48 96 V40 H78 V96" />
          <path d="M78 96 V54 H100 V96" />
          <path d="M58 40 V28 H68 V40" />
          <circle cx="92" cy="28" r="6" />
        </svg>
      );
    case "blueprint":
      return (
        <svg {...common}>
          <rect x="18" y="22" width="84" height="76" rx="10" />
          <path d="M34 40 H50 M34 60 H50 M34 80 H50" />
          <path d="M62 40 H86 M62 60 H86 M62 80 H86" />
        </svg>
      );
    case "quizbot":
      return (
        <svg {...common}>
          <rect x="22" y="24" width="76" height="52" rx="16" />
          <path d="M40 88 L48 76" />
          <path d="M40 46 H80 M40 58 H68" />
          <circle cx="86" cy="30" r="8" />
        </svg>
      );
    case "checklist":
      return (
        <svg {...common}>
          <rect x="28" y="16" width="64" height="88" rx="8" />
          <path d="M42 40 l6 6 12-14" />
          <path d="M42 64 l6 6 12-14" />
          <path d="M42 88 H74" />
        </svg>
      );
    case "signal":
      return (
        <svg {...common}>
          <circle cx="60" cy="78" r="5" fill="currentColor" stroke="none" />
          <path d="M42 66a24 24 0 0 1 36 0" />
          <path d="M30 54a40 40 0 0 1 60 0" />
          <path d="M18 42a56 56 0 0 1 84 0" />
        </svg>
      );
  }
}
