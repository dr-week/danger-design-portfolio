"use client";

import type { RefObject } from "react";
import type { ReelVideo } from "@/config/videoData";
import { withBasePath } from "@/utils/path";

interface PhoneScreenProps {
  current: ReelVideo;
  index: number;
  total: number;
  isVisible: boolean;
  isMuted: boolean;
  videoRef: RefObject<HTMLVideoElement | null>;
  ytHostRef: RefObject<HTMLDivElement | null>;
  isPlaying: boolean;
  onVideoPlaying: () => void;
}

export default function PhoneScreen({
  current,
  index,
  total,
  isVisible,
  isMuted,
  videoRef,
  ytHostRef,
  isPlaying,
  onVideoPlaying,
}: PhoneScreenProps) {
  return (
    <div className="iphone-screen">
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-20 border border-zinc-800" />
      <div className="iphone-glare" />

      <img
        src={`https://i.ytimg.com/vi/${current.id}/hqdefault.jpg`}
        alt={current.title}
        className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-300 ${
          isPlaying ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      />

      {isVisible && current.localSrc ? (
        <video
          ref={videoRef}
          key={current.localSrc}
          src={withBasePath(current.localSrc)}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          onPlaying={onVideoPlaying}
          className="relative z-10 w-full h-full object-cover"
        />
      ) : (
        <div
          className={`relative z-10 w-full h-full overflow-hidden transition-opacity duration-300 ${
            isPlaying ? "opacity-100" : "opacity-0"
          }`}
        >
          <div ref={ytHostRef} className="w-full h-full pointer-events-none scale-[1.35]" />
        </div>
      )}

      <div className="absolute bottom-3 left-3 right-3 z-20 pointer-events-none bg-black/65 backdrop-blur-sm rounded-md px-2.5 py-1.5">
        <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest">
          {current.category} · {index + 1}/{total}
        </span>
        <p className="text-xs font-bold text-white truncate">{current.title}</p>
      </div>
    </div>
  );
}
