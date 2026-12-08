import React from "react";

export type MemberIconKind =
  | "king-winged"
  | "knight"
  | "bishop"
  | "coins"
  | "laptop-code";

interface MemberRoleIconProps {
  kind: MemberIconKind;
  className?: string;
}

export const MemberRoleIcon: React.FC<MemberRoleIconProps> = ({
  kind,
  className = "w-6 h-6",
}) => {
  switch (kind) {
    case "king-winged":
      return (
        <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
          {/* Left Wing */}
          <path d="M23 29C14 25 8 18 6 10c4 3 10 5 16 5-5-2-9-5-11-9 5 2 10 4 14 6l-2 17z" />
          <path d="M22 33c-7-1-12-4-15-9 4 2 9 3 14 2l1 7z" />
          <path d="M22 38c-5 0-9-2-12-5 3 1 7 1 11 0l1 5z" />
          {/* Right Wing */}
          <path d="M41 29c9-4 15-11 17-19-4 3-10 5-16 5 5-2 9-5 11-9-5 2-10 4-14 6l2 17z" />
          <path d="M42 33c7-1 12-4 15-9-4 2-9 3-14 2l-1 7z" />
          <path d="M42 38c5 0 9-2 12-5-3 1-7 1-11 0l-1 5z" />
          {/* Chess King Silhouette */}
          <path d="M31 7h2v4h3v2h-3v2.5c2.2.5 3.8 2.4 3.8 4.7 0 1.4-.6 2.6-1.5 3.5l2.2 15.8c1.6.9 2.7 2.5 2.7 4.5H23.8c0-2 1.1-3.6 2.7-4.5l2.2-15.8c-.9-.9-1.5-2.1-1.5-3.5 0-2.3 1.6-4.2 3.8-4.7V13h-3v-2h3V7z" />
          <rect x="21" y="46" width="22" height="4" rx="2" />
          <path d="M18 52c4 2.5 9 3.8 14 3.8s10-1.3 14-3.8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case "knight":
      return (
        <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
          <g transform="rotate(14 32 32)">
            <path d="M24 14l4-4 4 3.5c6.5.8 12 6.5 13 14.5.8 6.5-1.5 12-5.5 16H22c2.5-4.5 5-8.5 5.5-12.5-2.2 1.2-5 1.8-7.5 1.5l-3.5-3.5 4.5-6.5-2.5-3.5 5.5-5.5z" />
            <rect x="19" y="45" width="24" height="4" rx="1.5" />
            <rect x="17" y="51" width="28" height="4.5" rx="1.8" />
          </g>
        </svg>
      );

    case "bishop":
      return (
        <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
          <g transform="rotate(28 32 32)">
            <circle cx="32" cy="10" r="3.5" />
            <path d="M32 14.5c-5.2 2.8-8.5 7.6-8.5 12.8 0 3.2 1.3 5.8 3.2 7.5L23.5 44h17l-3.2-9.2c1.9-1.7 3.2-4.3 3.2-7.5 0-5.2-3.3-10-8.5-12.8zm3.8 7.2l-6.2 6.2-1.8-1.8 6.2-6.2 1.8 1.8z" />
            <rect x="21" y="45.5" width="22" height="3.8" rx="1.5" />
            <rect x="19" y="51" width="26" height="4.5" rx="1.8" />
          </g>
        </svg>
      );

    case "coins":
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          {/* Coin Stack */}
          <ellipse cx="39" cy="18" rx="13" ry="5.5" />
          <path d="M26 18v26c0 3 5.8 5.5 13 5.5s13-2.5 13-5.5V18" />
          <path d="M26 26.5c0 3 5.8 5.5 13 5.5s13-2.5 13-5.5" />
          <path d="M26 35c0 3 5.8 5.5 13 5.5s13-2.5 13-5.5" />
          {/* Foreground $ Coin */}
          <circle cx="21" cy="36" r="12" fill="#061A35" />
          <circle cx="21" cy="36" r="12" />
          <path d="M21 29v14M24.2 32.5c0-1.4-1.4-2.3-3.2-2.3s-3.2.9-3.2 2.3c0 3.2 6.4 1.6 6.4 4.8 0 1.5-1.4 2.5-3.2 2.5s-3.2-.9-3.2-2.3" strokeWidth="2.2" />
        </svg>
      );

    case "laptop-code":
      return (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <g transform="rotate(14 32 32)">
            {/* Laptop Screen */}
            <rect x="13" y="18" width="38" height="24" rx="2.5" />
            {/* Base */}
            <path d="M8 46h48" strokeWidth="3.2" />
            {/* Code lines */}
            <path d="M19 27h10M19 32h14M19 37h8" />
            {/* Gear Badge */}
            <circle cx="40" cy="22" r="8.5" fill="#061A35" />
            <circle cx="40" cy="22" r="8.5" />
            <path d="M37.5 20l-2 2 2 2M42.5 20l2 2-2 2" strokeWidth="2" />
          </g>
        </svg>
      );
  }
};
