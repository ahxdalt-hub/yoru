"use client";

import Link from "next/link";
import { useRef } from "react";
import { useImageTransition } from "./ImageTransition";

interface TransitionLinkProps extends React.ComponentProps<typeof Link> {
  transitionSrc?: string;
  transitionLabel?: string;
}

export function TransitionLink({
  transitionSrc,
  transitionLabel,
  onClick,
  onPointerEnter,
  onFocus,
  href,
  ...rest
}: TransitionLinkProps) {
  const context = useImageTransition();
  const ref = useRef<HTMLAnchorElement>(null);

  function preload() {
    if (!transitionSrc) return;
    const preload = new window.Image();
    preload.src = transitionSrc;
  }

  function handlePointerEnter(
    event: React.PointerEvent<HTMLAnchorElement>
  ) {
    onPointerEnter?.(event);
    if (context) preload();
  }

  function handleFocus(event: React.FocusEvent<HTMLAnchorElement>) {
    onFocus?.(event);
    if (context) preload();
  }

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (!context || !transitionSrc || event.defaultPrevented) return;
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    // Keyboard activation: let the browser navigate normally.
    if (event.detail === 0) return;

    const anchor = ref.current;
    if (!anchor) return;

    const media =
      anchor.querySelector<HTMLElement>("[data-transition-media]") ?? anchor;
    const rect = media.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const mediaImage = media.querySelector<HTMLImageElement>("img");
    const src = mediaImage?.currentSrc || mediaImage?.src || transitionSrc;

    event.preventDefault();
    context.begin({
      href: String(href),
      src,
      label: transitionLabel,
      rect: {
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      },
      fromPath: window.location.pathname,
    });
  }

  return (
    <Link
      ref={ref}
      href={href}
      onClick={handleClick}
      onPointerEnter={handlePointerEnter}
      onFocus={handleFocus}
      {...rest}
    />
  );
}
