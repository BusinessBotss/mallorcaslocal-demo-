"use client";

import { useLayoutEffect, useRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

export type ParallaxCardsTheme = "auto" | "light" | "dark";
export type ParallaxCardsLayout = "orbit" | "staggered";

export interface ParallaxCardsProps {
  images: string[];
  alts?: string[];
  cardCount?: number;
  perspective?: number;
  mouseSensitivity?: number;
  cardWidth?: number;
  cardHeight?: number;
  imagePosition?: string;
  animationDuration?: number;
  enableDepthFog?: boolean;
  fogIntensity?: number;
  enableMagneticAttraction?: boolean;
  magneticStrength?: number;
  layout?: ParallaxCardsLayout;
  rotation?: number;
  radius?: number;
  frame?: number;
  frameColor?: string;
  shadow?: number;
  grayscale?: number;
  focusScale?: number;
  theme?: ParallaxCardsTheme;
  onCardClick?: (index: number, imageUrl: string) => void;
  className?: string;
}

type Settings = Required<
  Omit<
    ParallaxCardsProps,
    | "images"
    | "alts"
    | "cardCount"
    | "radius"
    | "frame"
    | "frameColor"
    | "imagePosition"
    | "grayscale"
    | "className"
    | "onCardClick"
  >
>;

const orbit = [
  [-0.25, -0.2, -200, 0.9, -5, 5],
  [0.25, -0.25, -300, 0.85, -3, -4],
  [-0.3, 0.2, -400, 0.8, 4, 6],
  [0.3, 0.25, -500, 0.75, 5, -5],
  [0, -0.3, -700, 0.7, -6, 0],
  [-0.35, 0, -800, 0.65, 0, 7],
  [0.35, 0, -900, 0.6, 0, -7],
  [0, 0.3, -1000, 0.55, 6, 0],
  [-0.2, -0.15, -1200, 0.5, -3, 3],
  [0.2, -0.15, -1300, 0.45, -3, -3],
  [-0.2, 0.15, -1400, 0.4, 3, 3],
  [0.2, 0.15, -1500, 0.35, 3, -3],
];
const rolls = [-1.75, 1.92, 2.2, -1.95, 0.65, 1.6, -1.45, -0.9, -2.4, 2.95, -2.3, 1.8];

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const inOut = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - 4 * (1 - p) ** 3);
const pan = (p: number) => 1 - (1 - p) ** 2;
const pull = (p: number) => 1 - (1 - p) ** 3;

class Tween {
  private start: number[];
  private end: number[];
  private duration = 0;
  private elapsed = 0;
  private ease = inOut;
  pending = false;

  constructor(readonly value: number[]) {
    this.start = this.end = value;
  }

  to(end: number[], duration: number, ease = inOut) {
    this.pending = true;
    this.start = this.value.slice();
    this.end = end;
    this.duration = duration;
    this.elapsed = 0;
    this.ease = ease;
  }

  advance(dt: number, instant: boolean) {
    if (!this.pending) return false;
    this.elapsed += dt;
    const p = instant || this.duration <= 0 ? 1 : Math.min(this.elapsed / this.duration, 1);
    const t = this.ease(p);
    for (let i = 0; i < this.value.length; i++) {
      this.value[i] = p === 1 ? this.end[i] : this.start[i] + (this.end[i] - this.start[i]) * t;
    }
    this.pending = p < 1;
    return this.pending;
  }
}

function place(index: number, count: number, s: Settings, width: number, height: number, view: Window) {
  const { cardWidth, cardHeight, layout, perspective } = s;
  const [offsetX, offsetY, z, size, pitch, yaw] = orbit[index];
  const roll = rolls[index] * s.rotation;
  const projection = perspective / (perspective - z);
  const fog = s.enableDepthFog ? (-z / 1500) * s.fogIntensity : 0;
  if (layout === "staggered" || count < 4) {
    const w = Math.min(width, height * 2.1);
    const h = Math.min(height, width * 1.38);
    const rows = count < 4 ? 1 : w < h ? Math.ceil(count / (count > 8 ? 3 : 2)) : count <= 8 ? 2 : 3;
    const columns = Math.ceil(count / rows);
    const row = Math.floor(index / columns);
    const column = index % columns;
    const inRow = Math.min(columns, count - row * columns);
    const unit = Math.min(1, (0.793 * w) / (columns * cardWidth), (0.72 * h) / (rows * cardHeight));
    const x = ((column - (inRow - 1) / 2 + (row - (rows - 1) / 2) * 0.07) * 0.89 * w) / columns;
    const y = ((row - (rows - 1) / 2 + ((column % 2) - 0.5) * (count === 1 ? 0 : 0.17)) * 0.84 * h) / rows;
    const scale = unit * (0.78 + size * 0.26) / Math.pow(projection, 0.75);
    return [x / projection, y / projection, z, scale, (y / h) * 17, (-x / w) * 17, roll, fog];
  }
  const fitWidth = Math.max(width / 1080, (width * 0.25) / cardWidth);
  const unit = Math.min(1, fitWidth, height / 680, (width * 0.48) / cardWidth, (height * 0.55) / cardHeight);
  const scale = size * unit;
  const sceneHeight = Math.max(view.innerHeight, cardHeight * unit * 3.9);
  const x = offsetX * Math.min(view.innerWidth, width * 1.32);
  const y = offsetY * Math.min(sceneHeight, height * 1.43, width * 1.36);
  const limitX = Math.max(0, (width / 2 - 14) / projection - (scale * cardWidth) / 2);
  const limitY = Math.max(0, (height / 2 - 12) / projection - (scale * cardHeight) / 2);
  return [clamp(x, -limitX, limitX), clamp(y, -limitY, limitY), z, scale, pitch, yaw, roll, fog];
}

function isDark(node: HTMLElement, theme: ParallaxCardsTheme) {
  if (theme !== "auto") return theme === "dark";
  const color = (node.ownerDocument.defaultView ?? window).getComputedStyle(node).color;
  const rgb = color.startsWith("rgb") && color.match(/[\d.]+/g);
  if (rgb) return Number(rgb[0]) * 0.2126 + Number(rgb[1]) * 0.7152 + Number(rgb[2]) * 0.0722 > 127;
  const canvas = node.ownerDocument.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d");
  if (!context) return false;
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
  return r * 0.2126 + g * 0.7152 + b * 0.0722 > 127;
}

function createCards(root: HTMLDivElement, initial: Settings) {
  const doc = root.ownerDocument;
  const stage = root.firstElementChild as HTMLDivElement;
  const view = doc.defaultView ?? window;
  const motion = view.matchMedia("(prefers-reduced-motion: reduce)");
  const scheme = view.matchMedia("(prefers-color-scheme: dark)");
  const tilt = new Tween([0, 0]);
  let options = initial;
  let visible = false;
  let raf = 0;
  let last = 0;
  let selected = -1;
  let width = 0;
  let height = 0;
  let cards: { node: HTMLButtonElement; pose: Tween; magnet: Tween }[] = [];

  const theme = () => {
    const dark = isDark(root, options.theme);
    const strength = clamp(options.shadow, 0, 2);
    root.style.setProperty("--pc-frame", dark ? "#151515" : "#f2f2f2");
    root.style.setProperty("--pc-shadow", `0 25px 50px -12px rgb(0 0 0 / ${strength * (dark ? 0.35 : 0.25)})`);
  };

  function paint(dt: number) {
    const instant = motion.matches || options.animationDuration <= 0;
    let busy = tilt.advance(dt, instant);
    const [rx, ry] = tilt.value;
    stage.style.transform = `rotateY(${ry}deg) rotateX(${rx}deg)`;
    for (const { node, pose, magnet } of cards) {
      if (!pose.pending && !magnet.pending) continue;
      if (pose.advance(dt, instant)) busy = true;
      if (magnet.advance(dt, instant)) busy = true;
      const [x, y, z, scale, pitch, yaw, roll, fog] = pose.value;
      const [dx, dy] = magnet.value;
      node.style.transform = `translate3d(${x + dx}px,${y + dy}px,${z}px) rotateZ(${roll}deg) rotateY(${yaw}deg) rotateX(${pitch}deg) scale(${scale})`;
      node.style.opacity = String(Math.max(0.3, 1 - fog * 0.7));
      node.style.filter = fog ? `blur(${fog * 8}px)` : "none";
      node.style.boxShadow = z > 0 ? `0 0 0 4px rgb(255 255 255 / ${z / 200}), var(--pc-shadow)` : "var(--pc-shadow)";
    }
    return busy;
  }

  function tick(now: number) {
    raf = 0;
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    if (paint(dt)) raf = view.requestAnimationFrame(tick);
  }

  function wake() {
    if (!visible || doc.hidden || raf) return;
    if (motion.matches || options.animationDuration <= 0) {
      paint(0);
      return;
    }
    last = view.performance.now();
    raf = view.requestAnimationFrame(tick);
  }

  function arrange(duration: number) {
    const { cardWidth, cardHeight, perspective, focusScale } = options;
    const fit = 0.9 * (1 - 100 / perspective);
    const focus = Math.min(focusScale, (width * fit) / cardWidth, (height * fit) / cardHeight);
    tilt.to([0, 0], duration);
    cards.forEach(({ node, pose, magnet }, i) => {
      node.setAttribute("aria-pressed", String(i === selected));
      const target = i === selected ? [0, 0, 100, focus, 0, 0, 0, 0] : place(i, cards.length, options, width, height, view);
      pose.to(target, duration);
      magnet.to([0, 0], duration);
    });
    wake();
  }

  function measure(force = false) {
    const w = Math.max(1, root.clientWidth);
    const h = Math.max(1, root.clientHeight);
    if (!force && w === width && h === height && cards.length === stage.childElementCount) return;
    width = w;
    height = h;
    const start = Math.min(1, width / options.cardWidth, height / options.cardHeight);
    const first = !cards.length;
    cards = Array.from(stage.querySelectorAll("button"), (node, i) =>
      cards[i]?.node === node
        ? cards[i]
        : { node, pose: new Tween([0, 0, 0, start, 0, 0, 0, 0]), magnet: new Tween([0, 0]) },
    );
    if (selected >= cards.length) selected = -1;
    arrange(first ? options.animationDuration : 0);
    paint(0);
  }

  function select(index: number) {
    if (index < 0 && selected < 0) return;
    selected = selected === index ? -1 : index;
    arrange(options.animationDuration);
  }

  function track(event: PointerEvent) {
    if (!visible || selected !== -1 || motion.matches || !event.isPrimary) return;
    const bounds = root.getBoundingClientRect();
    const nx = (event.clientX - bounds.left) / bounds.width - 0.5;
    const ny = (event.clientY - bounds.top) / bounds.height - 0.5;
    tilt.to([-ny * options.mouseSensitivity, nx * options.mouseSensitivity], 1.2, pan);
    if (options.enableMagneticAttraction) {
      for (const { node, magnet } of cards) {
        const rect = node.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const distance = Math.hypot(dx, dy);
        const gain = distance ? (Math.max(0, 1 - distance / 500) * options.magneticStrength) / distance : 0;
        magnet.to([dx * gain, dy * gain], 0.8, pull);
      }
    }
    wake();
  }

  function leave() {
    if (selected !== -1) return;
    tilt.to([0, 0], 1.2, pan);
    if (options.enableMagneticAttraction) {
      for (const { magnet } of cards) magnet.to([0, 0], 0.8, pull);
    }
    wake();
  }

  function preference() {
    if (selected < 0) leave();
    else wake();
  }

  function visibility() {
    if (visible && !doc.hidden) wake();
    else {
      view.cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  const intersection = new view.IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visibility();
  });
  const resize = new view.ResizeObserver(() => measure());
  const resizeView = () => measure(true);
  const observer = new view.MutationObserver(theme);
  const attrs = { attributes: true, attributeFilter: ["class", "data-theme", "style"] };
  observer.observe(doc.documentElement, attrs);
  observer.observe(doc.body, attrs);
  intersection.observe(root);
  resize.observe(root);
  view.addEventListener("resize", resizeView);
  root.addEventListener("pointermove", track);
  root.addEventListener("pointerleave", leave);
  root.addEventListener("pointercancel", leave);
  doc.addEventListener("visibilitychange", visibility);
  motion.addEventListener("change", preference);
  scheme.addEventListener("change", theme);

  return {
    select,
    sync(settings: Settings) {
      const changed = (Object.keys(settings) as (keyof Settings)[]).some((k) => settings[k] !== options[k]);
      options = settings;
      theme();
      measure(changed);
    },
    destroy() {
      view.cancelAnimationFrame(raf);
      resize.disconnect();
      intersection.disconnect();
      observer.disconnect();
      view.removeEventListener("resize", resizeView);
      root.removeEventListener("pointermove", track);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("pointercancel", leave);
      doc.removeEventListener("visibilitychange", visibility);
      motion.removeEventListener("change", preference);
      scheme.removeEventListener("change", theme);
    },
  };
}

export function ParallaxCards({
  images,
  alts,
  cardCount = images.length,
  cardWidth = 430,
  cardHeight = 610,
  imagePosition = "center",
  perspective = 2500,
  mouseSensitivity = 3,
  animationDuration = 1.2,
  enableDepthFog = false,
  fogIntensity = 1,
  enableMagneticAttraction = false,
  magneticStrength = 50,
  layout = "orbit",
  rotation = 0,
  radius = 12,
  frame = 0,
  frameColor,
  shadow = 1,
  grayscale = 0,
  focusScale = 1.1,
  theme = "auto",
  onCardClick,
  className,
}: ParallaxCardsProps) {
  const root = useRef<HTMLDivElement>(null);
  const controller = useRef<ReturnType<typeof createCards> | null>(null);
  const visible = images.slice(0, clamp(cardCount, 0, 12));
  const width = Math.max(1, cardWidth);
  const height = Math.max(1, cardHeight);
  const inset = clamp(frame, 0, Math.min(width, height) / 2);
  const settings = {
    cardWidth: width,
    cardHeight: height,
    perspective: Math.max(200, perspective),
    mouseSensitivity,
    animationDuration,
    enableDepthFog,
    fogIntensity: Math.max(0, fogIntensity),
    enableMagneticAttraction,
    magneticStrength,
    layout,
    rotation,
    shadow,
    focusScale: Math.max(0.1, focusScale),
    theme,
  };

  useLayoutEffect(() => {
    return () => {
      controller.current?.destroy();
      controller.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    if (!root.current) return;
    controller.current ??= createCards(root.current, settings);
    controller.current.sync(settings);
  });

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "Escape") {
      controller.current?.select(-1);
      return;
    }
    const last = visible.length - 1;
    const keys: Record<string, number> = {
      ArrowLeft: index ? index - 1 : last,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    root.current?.querySelectorAll("button")[next].focus({ preventScroll: true });
  }

  return (
    <div
      ref={root}
      className={cn("relative h-full w-full overflow-hidden select-none", className)}
      style={{ perspective: settings.perspective }}
      onClick={(event) => {
        if (event.target === event.currentTarget) controller.current?.select(-1);
      }}
    >
      <div
        data-prints=""
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        {visible.map((url, index) => (
          <button
            key={index}
            type="button"
            aria-label={alts?.[index] || `Photo ${index + 1}`}
            aria-pressed="false"
            className="pointer-events-auto absolute box-border cursor-pointer border-0 opacity-0 focus-visible:outline-2 focus-visible:outline-offset-4"
            style={{
              width,
              height,
              padding: inset,
              borderRadius: radius,
              background: inset ? frameColor ?? "var(--pc-frame)" : "transparent",
              zIndex: visible.length - index,
            }}
            onClick={() => {
              controller.current?.select(index);
              onCardClick?.(index, url);
            }}
            onKeyDown={(event) => navigate(event, index)}
          >
            <span
              className="block h-full w-full bg-cover bg-center"
              style={{
                backgroundPosition: imagePosition,
                backgroundImage: `url(${JSON.stringify(url)})`,
                borderRadius: Math.max(0, radius - inset),
                filter: grayscale ? `grayscale(${clamp(grayscale)})` : undefined,
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default ParallaxCards;
