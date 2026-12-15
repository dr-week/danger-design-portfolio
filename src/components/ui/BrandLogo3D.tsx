"use client";

import { withBasePath } from "@/utils/path";

interface BrandLogo3DProps {
  size?: number;
  className?: string;
}

export default function BrandLogo3D({ size = 28, className = "" }: BrandLogo3DProps) {
  return (
    <img
      src={withBasePath("/logo.png")}
      alt="Danger Labs Logo"
      width={size}
      height={size}
      className={`logo-3d object-contain shrink-0 ${className}`}
    />
  );
}
