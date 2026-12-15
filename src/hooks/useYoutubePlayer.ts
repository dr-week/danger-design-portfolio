"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface YTPlayerInstance {
  loadVideoById: (id: string) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (v: number) => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    el: HTMLElement,
    opts: {
      host?: string;
      videoId: string;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: () => void;
        onStateChange?: (e: { data: number }) => void;
        onError?: (e: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState: { PLAYING: number };
}

export function useYoutubePlayer(
  videoId: string,
  prevId: string,
  nextId: string,
  isVisible: boolean,
  isMuted: boolean,
  enabled: boolean,
  onError?: (failedId: string) => void
) {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const readyRef = useRef(false);
  const onErrorRef = useRef(onError);
  const videoIdRef = useRef(videoId);
  onErrorRef.current = onError;
  videoIdRef.current = videoId;
  const [isPlaying, setIsPlaying] = useState(false);

  // Prefetch only prev & next cover thumbnails
  useEffect(() => {
    [prevId, nextId].forEach((id) => {
      if (!id) return;
      const img = new Image();
      img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
    });
  }, [prevId, nextId]);

  useEffect(() => {
    if (!enabled || !hostRef.current) return;
    let cancelled = false;

    const mount = () => {
      const YT = (window as unknown as { YT?: YTNamespace }).YT;
      if (cancelled || !YT?.Player || !hostRef.current || playerRef.current) return;
      playerRef.current = new YT.Player(hostRef.current, {
        host: "https://www.youtube-nocookie.com",
        videoId,
        playerVars: { autoplay: 1, mute: 1, controls: 0, playsinline: 1, loop: 1, playlist: videoId, rel: 0, modestbranding: 1 },
        events: {
          onReady: () => {
            readyRef.current = true;
            if (!isVisible) playerRef.current?.pauseVideo();
          },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.PLAYING) setIsPlaying(true);
          },
          onError: () => {
            onErrorRef.current?.(videoIdRef.current);
          },
        },
      });
    };

    const w = window as unknown as { YT?: YTNamespace; onYouTubeIframeAPIReady?: () => void };
    if (w.YT?.Player) mount();
    else {
      const prevCb = w.onYouTubeIframeAPIReady;
      w.onYouTubeIframeAPIReady = () => {
        prevCb?.();
        mount();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const s = document.createElement("script");
        s.src = "https://www.youtube.com/iframe_api";
        s.async = true;
        document.head.appendChild(s);
      }
    }

    return () => {
      cancelled = true;
      readyRef.current = false;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [enabled]);

  useEffect(() => {
    setIsPlaying(false);
    if (enabled && readyRef.current && playerRef.current) {
      playerRef.current.loadVideoById(videoId);
    }
  }, [videoId, enabled]);

  useEffect(() => {
    if (!readyRef.current || !playerRef.current) return;
    isVisible && !document.hidden ? playerRef.current.playVideo() : playerRef.current.pauseVideo();
  }, [isVisible]);

  useEffect(() => {
    const onVis = () => {
      if (!readyRef.current || !playerRef.current) return;
      document.hidden ? playerRef.current.pauseVideo() : isVisible && playerRef.current.playVideo();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [isVisible]);

  const syncMute = useCallback((muted: boolean) => {
    if (!readyRef.current || !playerRef.current) return;
    if (muted) playerRef.current.mute();
    else {
      playerRef.current.unMute();
      playerRef.current.setVolume(100);
    }
  }, []);

  useEffect(() => { syncMute(isMuted); }, [isMuted, syncMute]);

  const playNow = useCallback(() => {
    if (!readyRef.current || !playerRef.current) return;
    playerRef.current.playVideo();
  }, []);

  return { hostRef, isPlaying, setIsPlaying, playNow };
}
