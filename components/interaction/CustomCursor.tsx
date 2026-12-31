"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useSound } from "./SoundProvider";

type CursorMode = "default" | "hover" | "label" | "native" | "hidden";

interface CursorInfo {
  mode: CursorMode;
  label?: string;
}

function getCursorInfo(target: EventTarget | null): CursorInfo {
  if (!(target instanceof Element)) return { mode: "hidden" };

  if (
    target.closest(
      'input, textarea, select, [contenteditable="true"], [data-cursor="native"]'
    )
  ) {
    return { mode: "native" };
  }

  const labelled = target.closest<HTMLElement>("[data-cursor-label]");
  if (labelled) {
    return {
      mode: "label",
      label: labelled.dataset.cursorLabel || "View",
    };
  }

  if (target.closest('[data-cursor="view"]')) {
    return { mode: "label", label: "View" };
  }

  if (
    target.closest(
      'a, button, [role="button"], summary, label, [data-cursor="hover"]'
    )
  ) {
    return { mode: "hover" };
  }

  return { mode: "default" };
}

// Cursor outlines: a rounded arrow for idle, a cat head with ears for dragging.
// Both are sampled to 90 points so they can melt into each other.
const POINTS = 90;

const ARROW_PATH =
  "M 4.8 0.2 C 2.5 0.3 0.9 2.1 0.7 4.5 L 0.2 24.8 C 0 28 2.8 30.5 5.8 29.4 C 7 28.9 7.9 28 8.8 26.7 C 10.4 24.6 12.7 22.8 15.8 22.2 C 18.6 21.7 21.6 22 23.6 21 C 26.4 19.6 27.1 16.8 25 14 C 24.2 13 23.2 12.1 22 11.1 L 7.2 0.9 C 6.5 0.4 5.7 0.2 4.8 0.2 Z";

const CAT_HEAD_PATH =
  "M -10.2 -15.2 C -9.4 -13 -8 -9.4 -6.4 -6.8 C -4.6 -6.1 -2.4 -5.7 0 -5.7 C 2.4 -5.7 4.6 -6.1 6.4 -6.8 C 8 -9.4 9.4 -13 10.2 -15.2 C 12 -13.2 13.4 -9.8 14.4 -6.4 C 15.4 -3 15.8 0.4 15.1 3.4 C 13.8 8.3 9.2 11.6 0 11.6 C -9.2 11.6 -13.8 8.3 -15.1 3.4 C -15.8 0.4 -15.4 -3 -14.4 -6.4 C -13.4 -9.8 -12 -13.2 -10.2 -15.2 Z";

type Point = [number, number];

function outline(d: string): Point[] {
  const tokens = d.trim().split(/\s+/);
  const poly: Point[] = [];
  let i = 0;

  while (i < tokens.length) {
    const cmd = tokens[i++];
    if (cmd === "Q") {
      const cx = parseFloat(tokens[i++]);
      const cy = parseFloat(tokens[i++]);
      const ex = parseFloat(tokens[i++]);
      const ey = parseFloat(tokens[i++]);
      const [sx, sy] = poly[poly.length - 1];
      for (let k = 1; k <= 12; k++) {
        const u = k / 12;
        const w0 = (1 - u) * (1 - u);
        const w1 = 2 * u * (1 - u);
        const w2 = u * u;
        poly.push([
          w0 * sx + w1 * cx + w2 * ex,
          w0 * sy + w1 * cy + w2 * ey,
        ]);
      }
    } else if (cmd === "C") {
      const x1 = parseFloat(tokens[i++]);
      const y1 = parseFloat(tokens[i++]);
      const x2 = parseFloat(tokens[i++]);
      const y2 = parseFloat(tokens[i++]);
      const ex = parseFloat(tokens[i++]);
      const ey = parseFloat(tokens[i++]);
      const [sx, sy] = poly[poly.length - 1];
      for (let k = 1; k <= 18; k++) {
        const u = k / 18;
        const v = 1 - u;
        const w0 = v * v * v;
        const w1 = 3 * u * v * v;
        const w2 = 3 * u * u * v;
        const w3 = u * u * u;
        poly.push([
          w0 * sx + w1 * x1 + w2 * x2 + w3 * ex,
          w0 * sy + w1 * y1 + w2 * y2 + w3 * ey,
        ]);
      }
    } else if (cmd === "Z" || cmd === "z") {
      if (poly.length) poly.push([poly[0][0], poly[0][1]]);
      break;
    } else {
      poly.push([parseFloat(tokens[i++]), parseFloat(tokens[i++])]);
    }
  }

  const length = (a: Point, b: Point) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  let total = 0;
  for (let k = 0; k < poly.length - 1; k++) {
    total += length(poly[k], poly[k + 1]);
  }

  const out: Point[] = [];
  let seg = 0;
  let before = 0;
  for (let n = 0; n < POINTS; n++) {
    const at = (total * n) / POINTS;
    while (
      seg + 2 < poly.length &&
      before + length(poly[seg], poly[seg + 1]) < at
    ) {
      before += length(poly[seg], poly[seg + 1]);
      seg++;
    }
    const a = poly[Math.min(seg, poly.length - 2)];
    const b = poly[Math.min(seg + 1, poly.length - 1)];
    const len = Math.max(length(a, b), 1e-6);
    const u = Math.min(1, (at - before) / len);
    out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]);
  }
  return out;
}

const ARROW_OUTLINE = outline(ARROW_PATH);
const CAT_OUTLINE = outline(CAT_HEAD_PATH);

function shapePoints(blend: number): string {
  const t = Math.min(1, Math.max(0, blend));
  let out = "";
  for (let i = 0; i < POINTS; i++) {
    const ax = ARROW_OUTLINE[i][0];
    const ay = ARROW_OUTLINE[i][1];
    const cx = CAT_OUTLINE[i][0];
    const cy = CAT_OUTLINE[i][1];
    const x = ax + (cx - ax) * t;
    const y = ay + (cy - ay) * t;
    out += `${x.toFixed(2)},${y.toFixed(2)} `;
  }
  return out;
}

const ARROW_POINTS = shapePoints(0);

const fmt = (x: number, y: number) => `${x.toFixed(2)} ${y.toFixed(2)}`;

function smoothClosedPath(points: Point[]): string {
  const n = points.length;
  if (n < 3) return "";
  let d = `M ${fmt(points[0][0], points[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${fmt(c1x, c1y)} ${fmt(c2x, c2y)} ${fmt(p2[0], p2[1])}`;
  }
  return `${d} Z`;
}

function smoothOpenPath(points: Point[]): string {
  const n = points.length;
  if (n < 2) return "";
  let d = `M ${fmt(points[0][0], points[0][1])}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(n - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${fmt(c1x, c1y)} ${fmt(c2x, c2y)} ${fmt(p2[0], p2[1])}`;
  }
  return d;
}

function offsetLine(points: { x: number; y: number }[], offset: number): Point[] {
  const n = points.length;
  const out: Point[] = [];
  for (let i = 0; i < n; i++) {
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(n - 1, i + 1)];
    let tx = next.x - prev.x;
    let ty = next.y - prev.y;
    const m = Math.hypot(tx, ty);
    if (m > 0.001) {
      tx /= m;
      ty /= m;
    } else {
      tx = 1;
      ty = 0;
    }
    out.push([points[i].x - ty * offset, points[i].y + tx * offset]);
  }
  return out;
}

function ribbonPath(
  points: { x: number; y: number }[],
  maxHalf: number,
  offset: number
): string {
  const n = points.length;
  if (n < 2) return "";
  const left: Point[] = [];
  const right: Point[] = [];
  for (let i = 0; i < n; i++) {
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(n - 1, i + 1)];
    let tx = next.x - prev.x;
    let ty = next.y - prev.y;
    const m = Math.hypot(tx, ty);
    if (m > 0.001) {
      tx /= m;
      ty /= m;
    } else {
      tx = 1;
      ty = 0;
    }
    const nx = -ty;
    const ny = tx;
    const half = maxHalf * Math.pow(n > 1 ? i / (n - 1) : 1, 0.9);
    const cx = points[i].x + nx * offset;
    const cy = points[i].y + ny * offset;
    left.push([cx + nx * half, cy + ny * half]);
    right.push([cx - nx * half, cy - ny * half]);
  }
  const loop: Point[] = [...left];
  for (let i = n - 1; i >= 1; i--) loop.push(right[i]);
  return smoothClosedPath(loop);
}

// Glide's spring model (Smooth feel, Ink weight, 75% size) drives the motion.
const FEEL_HZ = 4.6 * 1.1;
const FEEL_DAMPING = 0.78 * 0.92;
const FEEL_LEAD = 0.55;
const FEEL_WOBBLE = 0.42 * 0.92;
const WEIGHT_STRETCH = 1.5;
const WEIGHT_PRESS = 0.78;
const BASE_SCALE = 1.12 * 0.75;
const MAX_STRETCH = 0.42;
const STIFFEST = 300;
const TAU = Math.PI * 2;
const TRAIL_SECS = 0.3;

interface Spring {
  x: number;
  v: number;
}

const makeSpring = (x: number): Spring => ({ x, v: 0 });

function stepTo(s: Spring, to: number, w: number, z: number, h: number) {
  s.v += (w * w * (to - s.x) - 2 * z * w * s.v) * h;
  s.x += s.v * h;
}

function stepLead(
  s: Spring,
  to: number,
  toV: number,
  w: number,
  z: number,
  lead: number,
  h: number
) {
  s.v += (w * w * (to - s.x) + lead * z * w * toV - 2 * z * w * s.v) * h;
  s.x += s.v * h;
}

function still(s: Spring, to: number, close: number) {
  return Math.abs(s.x - to) < close && Math.abs(s.v) < close * 20;
}

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [info, setInfo] = useState<CursorInfo>({ mode: "hidden" });

  const sound = useSound();
  const playSound = sound?.play;
  const playSoundRef = useRef(playSound);
  useEffect(() => {
    playSoundRef.current = playSound;
  }, [playSound]);

  const posRef = useRef<HTMLDivElement>(null);
  const morphRef = useRef<HTMLDivElement>(null);
  const shapeRef = useRef<SVGPolygonElement>(null);
  const rimRef = useRef<SVGPolygonElement>(null);
  const eyesRef = useRef<SVGGElement>(null);
  const pupilsRef = useRef<SVGGElement>(null);
  const tailRef = useRef<SVGGElement>(null);
  const tailMainRef = useRef<SVGPathElement>(null);
  const tailTopRef = useRef<SVGPathElement>(null);
  const tailBottomRef = useRef<SVGPathElement>(null);
  const tailLine1Ref = useRef<SVGPathElement>(null);
  const tailLine2Ref = useRef<SVGPathElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const beadRef = useRef<HTMLSpanElement>(null);
  const effectsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)"
    );
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      setInfo({ mode: "hidden" });
      return;
    }

    const posEl = posRef.current;
    const morphEl = morphRef.current;
    const shapeEl = shapeRef.current;
    const rimEl = rimRef.current;
    const effectsEl = effectsRef.current;
    if (!posEl || !morphEl || !shapeEl || !rimEl) return;

    const root = document.documentElement;
    root.classList.add("custom-cursor-enabled");

    let targetX = -100;
    let targetY = -100;
    let prevTargetX = targetX;
    let prevTargetY = targetY;
    let targetVx = 0;
    let targetVy = 0;
    let speed = 0;
    let held = false;
    let clicked = false;
    let snap = 0;
    let catActive = false;
    let infoKey = "hidden|";
    let hideCursor = true;
    let hasPointer = false;
    let rafId = 0;
    let lastTime = 0;
    let lastBlend = 0;
    let dragSoundPlayed = false;

    let tailSpeedNorm = 0;
    let scrollPull = 0;
    let scrollHold = 0;

    const trail: { x: number; y: number; t: number }[] = [];

    const xSpring = makeSpring(-100);
    const ySpring = makeSpring(-100);
    const stretch0 = makeSpring(0);
    const stretch1 = makeSpring(0);
    const leanSpring = makeSpring(0);
    const pressSpring = makeSpring(1);
    const sizeSpring = makeSpring(1);
    const blendSpring = makeSpring(0);
    const scrollShow = makeSpring(0);
    const scrollBead = makeSpring(0);
    const haloX = makeSpring(-100);
    const haloY = makeSpring(-100);

    const render = () => {
      posEl.style.transform = `translate3d(${xSpring.x}px, ${ySpring.x}px, 0)`;

      const k = BASE_SCALE * pressSpring.x * sizeSpring.x;
      const lean = (leanSpring.x * Math.PI) / 180;
      const cos = Math.cos(lean);
      const sin = Math.sin(lean);
      const e0 = clamp(stretch0.x, -MAX_STRETCH, MAX_STRETCH);
      const e1 = clamp(stretch1.x, -MAX_STRETCH, MAX_STRETCH);

      const a = k * ((1 + e0) * cos + e1 * sin);
      const b = k * (e1 * cos + (1 - e0) * sin);
      const c = k * (-(1 + e0) * sin + e1 * cos);
      const d = k * (-e1 * sin + (1 - e0) * cos);
      morphEl.style.transform = `matrix(${a.toFixed(4)}, ${b.toFixed(4)}, ${c.toFixed(4)}, ${d.toFixed(4)}, 0, 0)`;

      // Light halo rim: trails the cursor by a tiny clamped lag so it never detaches.
      if (rimEl) {
        let ox = haloX.x - xSpring.x;
        let oy = haloY.x - ySpring.x;
        const mag = Math.hypot(ox, oy);
        if (mag > 1.1) {
          ox *= 1.1 / mag;
          oy *= 1.1 / mag;
        }
        const inv = 1 / Math.max(0.15, k);
        rimEl.setAttribute(
          "transform",
          `translate(${(ox * inv).toFixed(2)} ${(oy * inv).toFixed(2)})`
        );
      }

      const blend = clamp(blendSpring.x, 0, 1);
      if (Math.abs(blend - lastBlend) > 0.0008) {
        const points = shapePoints(blend);
        shapeEl.setAttribute("points", points);
        rimEl.setAttribute("points", points);
        lastBlend = blend;
      }

      // Cat eyes fade and pop in as the head forms.
      if (eyesRef.current) {
        const eyeShow = clamp((blendSpring.x - 0.3) / 0.55, 0, 1);
        const eyeScale = 0.45 + 0.55 * blendSpring.x;
        eyesRef.current.style.opacity = eyeShow.toFixed(3);
        eyesRef.current.style.transform = `scale(${eyeScale.toFixed(3)})`;
      }
      if (pupilsRef.current) {
        const mag = Math.hypot(xSpring.v, ySpring.v);
        let lookX = 0;
        let lookY = 0;
        if (mag > 1) {
          const reach = Math.min(1, mag / 900);
          lookX = (xSpring.v / mag) * reach;
          lookY = (ySpring.v / mag) * reach;
        }
        pupilsRef.current.style.transform = `translate(${lookX.toFixed(2)}px, ${lookY.toFixed(2)}px)`;
      }

      // Smooth path-following cat tail with streaks and speed lines.
      if (tailRef.current) {
        const total = trail.length;
        if (blend < 0.02 || total < 3) {
          tailRef.current.style.opacity = "0";
        } else {
          tailRef.current.style.opacity = String(Math.min(1, blend * 1.5));
          const m = Math.max(3, Math.min(total, Math.ceil(total * blend)));
          const pts = trail.slice(total - m);

          tailMainRef.current?.setAttribute(
            "d",
            ribbonPath(pts, 5.2 * blend, 0)
          );

          if (pts.length >= 4) {
            const topStart = Math.floor((pts.length - 1) * 0.22);
            tailTopRef.current?.setAttribute(
              "d",
              ribbonPath(pts.slice(topStart), 2.2 * blend, 4.8 * blend)
            );

            const botStart = Math.floor((pts.length - 1) * 0.08);
            const botEnd = Math.max(
              botStart + 2,
              Math.floor((pts.length - 1) * 0.7)
            );
            tailBottomRef.current?.setAttribute(
              "d",
              ribbonPath(pts.slice(botStart, botEnd + 1), 1.9 * blend, -4.5 * blend)
            );

            const lineStart = Math.floor((pts.length - 1) * 0.34);
            const lineEnd = Math.floor((pts.length - 1) * 0.86);
            const linePts = pts.slice(lineStart, lineEnd + 1);
            tailLine1Ref.current?.setAttribute(
              "d",
              linePts.length >= 2
                ? smoothOpenPath(offsetLine(linePts, 5.2 * blend + 4.5))
                : ""
            );

            const line2Start = Math.floor((pts.length - 1) * 0.5);
            const line2End = Math.floor((pts.length - 1) * 0.78);
            const linePts2 = pts.slice(line2Start, line2End + 1);
            tailLine2Ref.current?.setAttribute(
              "d",
              linePts2.length >= 2
                ? smoothOpenPath(offsetLine(linePts2, 5.2 * blend + 7.5))
                : ""
            );
          } else {
            tailTopRef.current?.setAttribute("d", "");
            tailBottomRef.current?.setAttribute("d", "");
            tailLine1Ref.current?.setAttribute("d", "");
            tailLine2Ref.current?.setAttribute("d", "");
          }
        }
      }

      // Scroll bead tube beside the cursor.
      if (scrollRef.current) {
        const show = clamp(scrollShow.x, 0, 1);
        scrollRef.current.style.opacity = hideCursor
          ? "0"
          : String(Math.min(1, show * 1.15));
        scrollRef.current.style.transform = `scale(${(0.72 + 0.28 * Math.min(1.08, show)).toFixed(3)})`;
      }
      if (beadRef.current) {
        const bx = clamp(scrollBead.x, -1.15, 1.15);
        const stretch = Math.min(0.9, Math.abs(scrollBead.v) * 0.07);
        beadRef.current.style.transform = `translate(-50%, -50%) translateY(${(bx * 9.5).toFixed(2)}px) scaleY(${(1 + stretch).toFixed(2)})`;
      }
    };

    const tick = (time: number) => {
      const dt = lastTime
        ? Math.min(0.04, Math.max(0.001, (time - lastTime) / 1000))
        : 1 / 60;
      lastTime = time;
      const nowS = time / 1000;

      const rawVx = (targetX - prevTargetX) / dt;
      const rawVy = (targetY - prevTargetY) / dt;
      prevTargetX = targetX;
      prevTargetY = targetY;

      const leadK = 1 - Math.exp(-dt * 45);
      targetVx += (rawVx - targetVx) * leadK;
      targetVy += (rawVy - targetVy) * leadK;

      const rawSpeed = Math.hypot(rawVx, rawVy) / BASE_SCALE;
      speed = Math.max(rawSpeed, speed * Math.exp(-dt * 14));

      if (clicked) {
        snap = 0.14;
        clicked = false;
      }
      snap -= dt;

      const pressTarget = held ? WEIGHT_PRESS : 1;
      const sizeTarget = infoKey.startsWith("hover|") ? 1.08 : 1;

      const tight = 1 + 0.7 * (1 - Math.min(speed / 700, 1));
      const snapping = snap > 0;
      const w = snapping ? 165 : Math.min(STIFFEST, TAU * FEEL_HZ * tight);
      const z = snapping ? 1 : FEEL_DAMPING;
      const lead = snapping ? 1 : FEEL_LEAD;

      const vDesign = Math.hypot(xSpring.v, ySpring.v) / BASE_SCALE;
      if (!catActive && vDesign > 1400) catActive = true;
      else if (catActive && vDesign < 650) catActive = false;
      const blendTarget = catActive ? 1 : 0;
      const amount = Math.min(vDesign / 5000, 0.34) * WEIGHT_STRETCH;
      const axis = 2 * Math.atan2(ySpring.v, xSpring.v);
      const stretchTarget0 = amount * Math.cos(axis);
      const stretchTarget1 = amount * Math.sin(axis);
      const leanTarget =
        clamp(xSpring.v / BASE_SCALE / 85, -18, 18) *
        Math.min(WEIGHT_STRETCH, 1);

      const speedNorm = Math.min(1, vDesign / 1600);
      tailSpeedNorm += (speedNorm - tailSpeedNorm) * (1 - Math.exp(-dt * 9));

      scrollHold -= dt;
      scrollPull *= Math.exp(-dt * 5);

      if (held && !dragSoundPlayed && speed > 450) {
        dragSoundPlayed = true;
        playSoundRef.current?.("drag");
      }

      const n = Math.max(1, Math.ceil(dt / 0.002));
      const h = dt / n;

      for (let i = 0; i < n; i++) {
        stepLead(xSpring, targetX, targetVx, w, z, lead, h);
        stepLead(ySpring, targetY, targetVy, w, z, lead, h);
        stepTo(haloX, xSpring.x, 17, 0.65, h);
        stepTo(haloY, ySpring.x, 17, 0.65, h);
        stepTo(sizeSpring, sizeTarget, 17, 0.62, h);
        stepTo(stretch0, stretchTarget0, 27, FEEL_WOBBLE, h);
        stepTo(stretch1, stretchTarget1, 27, FEEL_WOBBLE, h);
        stepTo(leanSpring, leanTarget, 20, 0.6, h);
        stepTo(pressSpring, pressTarget, 38, 0.45, h);
        stepTo(blendSpring, blendTarget, 36, 0.65, h);
        stepTo(scrollShow, scrollHold > 0 ? 1 : 0, 17, 0.7, h);
        stepTo(scrollBead, scrollPull, 24, 0.5, h);
      }

      const cursorSpeed = Math.hypot(xSpring.v, ySpring.v);
      if (cursorSpeed > 25) {
        const last = trail[trail.length - 1];
        if (
          !last ||
          Math.hypot(xSpring.x - last.x, ySpring.x - last.y) > 1.2
        ) {
          trail.push({ x: xSpring.x, y: ySpring.x, t: nowS });
        }
      }
      while (trail.length && nowS - trail[0].t > TRAIL_SECS) {
        trail.shift();
      }
      const maxLen = 72 + 52 * tailSpeedNorm;
      let totalLen = 0;
      for (let i = trail.length - 1; i > 0; i--) {
        totalLen += Math.hypot(
          trail[i].x - trail[i - 1].x,
          trail[i].y - trail[i - 1].y
        );
      }
      while (trail.length > 3 && totalLen > maxLen) {
        totalLen -= Math.hypot(
          trail[1].x - trail[0].x,
          trail[1].y - trail[0].y
        );
        trail.shift();
      }

      render();

      const atRest =
        snap <= 0 &&
        still(xSpring, targetX, 0.05) &&
        still(ySpring, targetY, 0.05) &&
        still(haloX, xSpring.x, 0.05) &&
        still(haloY, ySpring.x, 0.05) &&
        still(stretch0, 0, 0.002) &&
        still(stretch1, 0, 0.002) &&
        still(leanSpring, 0, 0.1) &&
        still(pressSpring, pressTarget, 0.003) &&
        still(sizeSpring, sizeTarget, 0.002) &&
        still(blendSpring, blendTarget, 0.004) &&
        tailSpeedNorm < 0.01 &&
        trail.length === 0 &&
        scrollHold <= 0 &&
        still(scrollShow, 0, 0.01) &&
        still(scrollBead, 0, 0.01) &&
        Math.abs(scrollPull) < 0.02;

      if (atRest) {
        rafId = 0;
        lastTime = 0;
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const spawnClickFx = (x: number, y: number) => {
      const fx = effectsEl;
      if (!fx) return;
      const turn = ((performance.now() / 1000) * 7.3) % 6;
      for (let i = 0; i < 7; i++) {
        const angle = turn + i * 0.9;
        const radius = 2 + (i % 3);
        const distance = 14 + ((i * 7) % 17);
        const dot = document.createElement("span");
        dot.style.position = "fixed";
        dot.style.left = `${x - radius}px`;
        dot.style.top = `${y - radius}px`;
        dot.style.width = `${radius * 2}px`;
        dot.style.height = `${radius * 2}px`;
        dot.style.borderRadius = "9999px";
        dot.style.background = "#0a0a0b";
        dot.style.boxShadow = "0 0 0 1px rgba(241,237,228,0.9)";
        dot.style.pointerEvents = "none";
        dot.style.willChange = "transform, opacity";
        fx.appendChild(dot);

        const endX = Math.cos(angle) * distance;
        const endY = Math.sin(angle) * distance + 11;
        const anim = dot.animate(
          [
            { transform: "translate(0px, 0px) scale(1)", opacity: 1 },
            {
              transform: `translate(${endX.toFixed(2)}px, ${endY.toFixed(2)}px) scale(0)`,
              opacity: 1,
            },
          ],
          { duration: 560, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
        anim.onfinish = () => dot.remove();
        anim.oncancel = () => dot.remove();
      }
    };

    const updateInfo = (target: EventTarget | null) => {
      const next = getCursorInfo(target);
      const key = `${next.mode}|${next.label ?? ""}`;
      if (key === infoKey) return;
      infoKey = key;
      hideCursor = next.mode === "hidden" || next.mode === "native";
      setInfo(next);
      schedule();
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!hasPointer) {
        hasPointer = true;
        xSpring.x = targetX;
        ySpring.x = targetY;
        xSpring.v = 0;
        ySpring.v = 0;
        haloX.x = targetX;
        haloY.x = targetY;
        haloX.v = 0;
        haloY.v = 0;
        prevTargetX = targetX;
        prevTargetY = targetY;
        render();
        setVisible(true);
      }
      updateInfo(event.target);
      schedule();
    };

    const onOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      updateInfo(event.target);
    };

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "touch" || event.button !== 0) return;
      held = true;
      clicked = true;
      dragSoundPlayed = false;
      const mode = getCursorInfo(event.target).mode;
      if (mode !== "hover" && mode !== "label") {
        playSoundRef.current?.("cursor");
      }
      spawnClickFx(event.clientX, event.clientY);
      schedule();
    };

    const onUp = () => {
      held = false;
      schedule();
    };

    const onWheel = (event: WheelEvent) => {
      if (event.deltaY !== 0) {
        scrollPull = clamp(
          scrollPull - Math.sign(event.deltaY) * 0.7,
          -1,
          1
        );
        scrollHold = 0.5;
        schedule();
      }
    };

    const onLeave = () => {
      setVisible(false);
      held = false;
      schedule();
    };
    const onEnter = () => setVisible(true);
    const onBlur = () => {
      setVisible(false);
      held = false;
      schedule();
    };
    const onFocus = () => {
      if (hasPointer) setVisible(true);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);

    return () => {
      root.classList.remove("custom-cursor-enabled");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("wheel", onWheel);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
      if (rafId) window.cancelAnimationFrame(rafId);
      effectsEl?.replaceChildren();
    };
  }, [enabled]);

  if (!enabled) return null;

  const hidden = info.mode === "hidden" || info.mode === "native";
  const isLabel = info.mode === "label";
  const showShape = !hidden;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] select-none"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.22s linear" }}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full"
      >
        <g ref={tailRef} opacity="0">
          <path
            ref={tailMainRef}
            fill="#0a0a0b"
            stroke="#f1ede4"
            strokeWidth="2"
            strokeOpacity="0.95"
            strokeLinejoin="round"
          />
          <path
            ref={tailTopRef}
            fill="#0a0a0b"
            stroke="#f1ede4"
            strokeWidth="1.5"
            strokeOpacity="0.95"
            strokeLinejoin="round"
          />
          <path
            ref={tailBottomRef}
            fill="#0a0a0b"
            stroke="#f1ede4"
            strokeWidth="1.5"
            strokeOpacity="0.95"
            strokeLinejoin="round"
          />
          <path
            ref={tailLine1Ref}
            fill="none"
            stroke="#f1ede4"
            strokeWidth="1.1"
            strokeOpacity="0.85"
            strokeLinecap="round"
          />
          <path
            ref={tailLine2Ref}
            fill="none"
            stroke="#f1ede4"
            strokeWidth="1"
            strokeOpacity="0.7"
            strokeLinecap="round"
          />
        </g>
      </svg>

      <div
        ref={posRef}
        className="fixed left-0 top-0 will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        <div
          className="absolute left-0 top-0 transition-opacity duration-150"
          style={{ opacity: showShape ? 1 : 0 }}
        >
          <div
            className="glide-cursor-breath absolute left-0 top-0"
            style={{ transformOrigin: "0 0" }}
          >
            <div
              ref={morphRef}
              className="absolute left-0 top-0 will-change-transform"
              style={{ transformOrigin: "0 0" }}
            >
              <svg
                width="120"
                height="120"
                viewBox="-60 -60 120 120"
                className="absolute left-[-60px] top-[-60px] overflow-visible"
                style={{ overflow: "visible" }}
              >
                <polygon
                  ref={rimRef}
                  points={ARROW_POINTS}
                  fill="#f1ede4"
                  stroke="#f1ede4"
                  strokeWidth="4.8"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
                <polygon
                  ref={shapeRef}
                  points={ARROW_POINTS}
                  fill="#0a0a0b"
                  stroke="#0a0a0b"
                  strokeWidth="0.6"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />

                <g
                  ref={eyesRef}
                  opacity="0"
                  style={{
                    transformBox: "fill-box",
                    transformOrigin: "50% 50%",
                  }}
                >
                  <circle cx="-5.1" cy="0.9" r="3.15" fill="#f1ede4" />
                  <circle cx="5.1" cy="0.9" r="3.15" fill="#f1ede4" />
                  <g ref={pupilsRef}>
                    <circle cx="-5.1" cy="0.9" r="1.4" fill="#0a0a0b" />
                    <circle cx="5.1" cy="0.9" r="1.4" fill="#0a0a0b" />
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="absolute left-[27px] top-[1px] h-[30px] w-[7px] will-change-transform"
          style={{
            opacity: 0,
            transform: "scale(0.72)",
            transformOrigin: "50% 50%",
          }}
        >
          <span className="absolute inset-0 rounded-full border border-paper/75 bg-ink/55" />
          <span
            ref={beadRef}
            className="absolute left-1/2 top-1/2 h-[7px] w-[4px] rounded-full bg-paper shadow-[0_0_0_1px_rgba(10,10,11,0.85)] will-change-transform"
            style={{ transform: "translate(-50%, -50%)" }}
          />
        </div>

        <div
          className={cn(
            "absolute left-[30px] top-[12px] origin-left transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
            isLabel && !hidden
              ? "translate-y-0 scale-100 opacity-100"
              : "-translate-y-1 scale-90 opacity-0"
          )}
        >
          <span className="block whitespace-nowrap rounded-full bg-paper px-3.5 py-2 text-[10px] uppercase leading-none tracking-[0.18em] text-ink shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
            {info.label ?? "View"}
          </span>
        </div>
      </div>

      <div ref={effectsRef} />
    </div>
  );
}
