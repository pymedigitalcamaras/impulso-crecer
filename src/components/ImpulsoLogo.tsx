import React from "react";

interface ImpulsoLogoProps {
  variant?: "dark" | "light";
  showSubtitle?: boolean;
  compact?: boolean;
}

export function ImpulsoLogo({
  variant = "dark",
  showSubtitle = false,
  compact = false,
}: ImpulsoLogoProps) {
  const mainTextColor = variant === "dark" ? "text-white" : "text-[#0F1724]";
  const subTextColor = variant === "dark" ? "text-slate-400" : "text-slate-500";

  return (
    <div className="inline-flex items-center gap-3 select-none group">
      {/* Architectural Swiss-Modernist Emblem */}
      <svg
        width={compact ? 36 : 42}
        height={compact ? 36 : 42}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="icGoldGrad" x1="8" y1="36" x2="36" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D68A0E" />
            <stop offset="55%" stopColor="#E8A020" />
            <stop offset="100%" stopColor="#FAD16E" />
          </linearGradient>
          <linearGradient id="icShieldBg" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#17243A" />
            <stop offset="100%" stopColor="#0B1220" />
          </linearGradient>
        </defs>
        <rect
          x="1"
          y="1"
          width="42"
          height="42"
          rx="11"
          fill="url(#icShieldBg)"
          stroke="url(#icGoldGrad)"
          strokeWidth="1.5"
        />
        {/* Three rising financial/growth pillars */}
        <rect x="9.5" y="25.5" width="5" height="9" rx="1.5" fill="#94A3B8" fillOpacity="0.45" />
        <rect x="17.5" y="19.5" width="5" height="15" rx="1.5" fill="#E2E8F0" fillOpacity="0.88" />
        <rect x="25.5" y="13.5" width="5" height="21" rx="1.5" fill="url(#icGoldGrad)" />
        {/* Sharp upward momentum accent arrow */}
        <path
          d="M11 21.5L20 14.5L26 17.5L34.5 9.5M34.5 9.5H28.8M34.5 9.5V15.2"
          stroke="#FAD16E"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-extrabold tracking-[-0.03em] ${
              compact ? "text-[17px]" : "text-[19px]"
            } ${mainTextColor}`}
          >
            IMPULSO
          </span>
          <span
            className={`font-bold tracking-[0.06em] text-[#E8A020] ${
              compact ? "text-[15px]" : "text-[16px]"
            }`}
          >
            CRECER
          </span>
        </div>
        {showSubtitle && (
          <span
            className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${subTextColor}`}
          >
            Contabilidad · Finanzas · Trámites
          </span>
        )}
      </div>
    </div>
  );
}
