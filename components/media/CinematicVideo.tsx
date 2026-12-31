"use client";

import { useEffect, useRef, useState } from "react";
import type { FilmClip, VideoSource } from "@/lib/media";
import { cn } from "@/lib/utils";

interface CinematicVideoProps {
  clip: FilmClip;
  alt?: string;
  className?: string;
  videoClassName?: string;
  posterClassName?: string;
  priority?: boolean;
  /** Root-margin used to arm the video shortly before it scrolls into view. */
  rootMargin?: string;
}

type ConnectionLike = {
  saveData?: boolean;
  effectiveType?: string;
};

function chooseSources(clip: FilmClip, mobile: boolean): VideoSource {
  if (mobile && clip.sources.mobile) return clip.sources.mobile;
  return clip.sources.desktop;
}

export function CinematicVideo({
  clip,
  alt = "",
  className,
  videoClassName,
  posterClassName,
  priority = false,
  rootMargin = "240px 0px",
}: CinematicVideoProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [armed, setArmed] = useState(priority);
  const [inView, setInView] = useState(priority);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  // Decide whether video is appropriate for this visitor / device.
  useEffect(() => {
    const reduceQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const mobileQuery = window.matchMedia(
      "(max-width: 767px), (pointer: coarse)"
    );

    const update = () => {
      const connection = (
        navigator as Navigator & { connection?: ConnectionLike }
      ).connection;
      const saveData = connection?.saveData === true;
      const slowNetwork =
        connection?.effectiveType === "slow-2g" ||
        connection?.effectiveType === "2g";
      setAllowed(!reduceQuery.matches && !saveData && !slowNetwork);
      setMobile(mobileQuery.matches);
    };

    update();
    reduceQuery.addEventListener("change", update);
    mobileQuery.addEventListener("change", update);
    return () => {
      reduceQuery.removeEventListener("change", update);
      mobileQuery.removeEventListener("change", update);
    };
  }, []);

  // Arm the video only when it approaches the viewport, and pause it otherwise.
  useEffect(() => {
    if (!allowed || failed) return;
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setArmed(true);
          setInView(true);
        } else {
          setInView(false);
        }
      },
      { rootMargin, threshold: 0 }
    );
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [allowed, failed, rootMargin]);

  // Play only in view and while the tab is visible.
  useEffect(() => {
    if (!allowed || !armed || failed) return;
    const video = videoRef.current;
    if (!video) return;

    const sync = () => {
      if (inView && !document.hidden) {
        const attempt = video.play();
        if (attempt && typeof attempt.catch === "function") {
          attempt.catch(() => {
            // Autoplay refused — the poster stays visible.
          });
        }
      } else {
        video.pause();
      }
    };

    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [allowed, armed, failed, inView]);

  const sources = chooseSources(clip, mobile);
  const showVideo = allowed && armed && !failed;

  return (
    <div
      ref={wrapperRef}
      data-cinematic-video={showVideo && ready ? "playing" : "poster"}
      className={cn(
        "relative h-full w-full overflow-hidden bg-ink",
        className
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={clip.poster}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        draggable={false}
        className={cn(
          "absolute inset-0 h-full w-full object-cover",
          videoClassName,
          posterClassName
        )}
      />
      {showVideo && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          autoPlay
          preload={priority ? "auto" : "metadata"}
          poster={clip.poster}
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          onCanPlay={() => setReady(true)}
          onPlaying={() => setReady(true)}
          onError={() => {
            setFailed(true);
            setReady(false);
          }}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]",
            ready ? "opacity-100" : "opacity-0",
            videoClassName
          )}
        >
          {sources.webm && (
            <source src={sources.webm} type="video/webm" />
          )}
          <source src={sources.mp4} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
