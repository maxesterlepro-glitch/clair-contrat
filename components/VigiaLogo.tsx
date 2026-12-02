import React from "react";

interface VigiaLogoProps {
  className?: string;
  size?: number;
}

export function VigiaLogo({ className = "", size = 32 }: VigiaLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <img
        src="/logo-vigia.jpeg"
        alt="VIGIA"
        width={size}
        height={size}
        className="rounded-md object-contain"
      />
      <span className="font-bold tracking-tight text-current">vigia</span>
    </span>
  );
}
