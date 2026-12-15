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
  iframeRef: RefObject<HTMLIFrameElement | null>;
}

export default function PhoneScreen({
  current,
  index,
  total,
  isVisible,
  isMuted,
  videoRef,
  iframeRef,
}: PhoneScreenProps) {
  return (
    <div className="iphone-screen">
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-20 border border-zinc-800" />
      <div className="iphone-glare" />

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
          className="w-full h-full object-cover"
        />
      ) : isVisible ? (
        <iframe
          ref={iframeRef}
          key={current.id}
          src={`https://www.youtube.com/embed/${current.id}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=0&enablejsapi=1&playsinline=1&loop=1&playlist=${current.id}&rel=0&modestbranding=1`}
          title={current.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          className="w-full h-full border-0 pointer-events-none scale-[1.35]"
        />
      ) : null}

      <div className="absolute bottom-3 left-3 right-3 z-20 pointer-events-none bg-black/65 backdrop-blur-sm rounded-md px-2.5 py-1.5">
        <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest">
          {current.category} · {index + 1}/{total}
        </span>
        <p className="text-xs font-bold text-white truncate">{current.title}</p>
      </div>
    </div>
  );
}
