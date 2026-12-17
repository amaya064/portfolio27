import type { ReactNode } from "react";

type IconProps = { className?: string };

function Svg({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ?? "h-5 w-5"}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const LayoutIcon = ({ className }: IconProps) => (
  <Svg className={className}><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></Svg>
);
export const UserIcon = ({ className }: IconProps) => (
  <Svg className={className}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></Svg>
);
export const DocIcon = ({ className }: IconProps) => (
  <Svg className={className}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></Svg>
);
export const FolderIcon = ({ className }: IconProps) => (
  <Svg className={className}><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></Svg>
);
export const GradIcon = ({ className }: IconProps) => (
  <Svg className={className}><path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" /></Svg>
);
export const AwardIcon = ({ className }: IconProps) => (
  <Svg className={className}><circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8" /></Svg>
);
export const ExternalIcon = ({ className }: IconProps) => (
  <Svg className={className}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" /></Svg>
);
export const LogoutIcon = ({ className }: IconProps) => (
  <Svg className={className}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></Svg>
);
export const PlusIcon = ({ className }: IconProps) => (
  <Svg className={className}><path d="M12 5v14M5 12h14" /></Svg>
);
export const EditIcon = ({ className }: IconProps) => (
  <Svg className={className}><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></Svg>
);
export const TrashIcon = ({ className }: IconProps) => (
  <Svg className={className}><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /></Svg>
);
export const UploadIcon = ({ className }: IconProps) => (
  <Svg className={className}><path d="M12 16V4M7 9l5-5 5 5M4 20h16" /></Svg>
);
export const CheckCircleIcon = ({ className }: IconProps) => (
  <Svg className={className}><circle cx="12" cy="12" r="9" /><path d="m8.5 12.5 2.5 2.5 4.5-5" /></Svg>
);
export const AlertIcon = ({ className }: IconProps) => (
  <Svg className={className}><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16h.01" /></Svg>
);
export const MenuIcon = ({ className }: IconProps) => (
  <Svg className={className}><path d="M3 6h18M3 12h18M3 18h18" /></Svg>
);
export const ArrowRightIcon = ({ className }: IconProps) => (
  <Svg className={className}><path d="M5 12h14M12 5l7 7-7 7" /></Svg>
);
export const ImageIcon = ({ className }: IconProps) => (
  <Svg className={className}><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="9" cy="9" r="2" /><path d="m21 15-5-5L5 21" /></Svg>
);
export const LogosIcon = ({ className }: IconProps) => (
  <Svg className={className}><rect x="3" y="4" width="8" height="6" rx="1.5" /><rect x="13" y="14" width="8" height="6" rx="1.5" /><path d="M11 7h2a2 2 0 0 1 2 2v5" /></Svg>
);
