import React from "react";

interface ImpulsoLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function ImpulsoLogo({ variant = "light", compact = false }: ImpulsoLogoProps) {
  const isDarkBg = variant === "dark";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Marca geométrica plana y limpia (estilo corporativo chileno real) */}
      <svg
        width={compact ? 32 : 36}
        height={compact ? 32 : 36}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          width="36"
          height="36"
          rx="8"
          fill={isDarkBg ? "#ffffff" : "#0B3C5D"}
        />
        <rect
          x="8"
          y="20"
          width="4.5"
          height="8"
          rx="1"
          fill={isDarkBg ? "#0B3C5D" : "#ffffff"}
          fillOpacity="0.45"
        />
        <rect
          x="15.5"
          y="15"
          width="4.5"
          height="13"
          rx="1"
          fill={isDarkBg ? "#0B3C5D" : "#ffffff"}
        />
        <rect
          x="23"
          y="9.5"
          width="5"
          height="18.5"
          rx="1"
          fill="#F26722"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1 tracking-[-0.03em]">
          <span
            className={`font-extrabold ${compact ? "text-[18px]" : "text-[20px]"} ${
              isDarkBg ? "text-white" : "text-[#0B3C5D]"
            }`}
          >
            Impulso
          </span>
          <span
            className={`font-bold ${compact ? "text-[18px]" : "text-[20px]"} text-[#F26722]`}
          >
            Crecer
          </span>
        </div>
      </div>
    </div>
  );
}
