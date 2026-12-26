"use client";

import { Children, isValidElement, useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ScrollStackVariant = "stack" | "deck" | "fade" | "flip" | "zoom" | "reveal";
export type ScrollStackTheme = "auto" | "light" | "dark";

export interface ScrollStackItem {
  eyebrow?: string;
  title?: string;
  body?: string;
  image?: string;
  alt?: string;
  imagePosition?: string;
  accent?: string;
}

export interface ScrollStackProps {
  items?: ScrollStackItem[];
  children?: ReactNode;
  variant?: ScrollStackVariant;
  scrollLength?: number;
  peek?: number;
  scaleStep?: number;
  blur?: number;
  dim?: number;
  smooth?: number;
  depth?: number;
  cardWidth?: number;
  cardHeight?: number;
  borderRadius?: number;
  perspective?: number;
  showProgress?: boolean;
  showCounter?: boolean;
  thumbnails?: boolean;
  imageZoom?: number;
  onIndexChange?: (index: number) => void;
  className?: string;
  theme?: ScrollStackTheme;
  caption?: "overlay" | "below";
  titleFont?: string;
  inset?: number;
  scrim?: number;
}

export const scrollStackItems: ScrollStackItem[] = [
  {
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=1200&auto=format&fit=crop",
    alt: "White cantilever above a glass atrium",
    imagePosition: "63% 50%",
  },
  {
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=1200&auto=format&fit=crop",
    alt: "Curved blue and white balconies framing a courtyard",
    imagePosition: "50% 49%",
  },
  {
    image: "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?q=80&w=1200&auto=format&fit=crop",
    alt: "Skyscrapers around an opening in the clouds",
    imagePosition: "50% 50%",
  },
  {
    image: "https://images.unsplash.com/photo-1470075801209-17f9ec0cada6?q=80&w=1200&auto=format&fit=crop",
    alt: "Blue glass facade over a bronze canopy",
    imagePosition: "57% 51%",
  },
  {
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1200&auto=format&fit=crop",
    alt: "Stepped office tower between two mirrored buildings",
    imagePosition: "50% 51%",
  },
];

const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x));
const ease = (t: number) => t * t * (3 - 2 * t);
const label = (n: number) => String(n).padStart(2, "0");

type Settings = Required<
  Pick<
    ScrollStackProps,
    "variant" | "peek" | "scaleStep" | "blur" | "dim" | "depth" | "borderRadius" | "smooth" | "theme" | "imageZoom"
  >
> & {
  onIndexChange?: (index: number) => void;
};

function watchStack(root: HTMLElement, stack: HTMLElement, nav: HTMLElement, settings: Settings) {
  const doc = root.ownerDocument;
  const win = doc.defaultView ?? window;
  const motion = win.matchMedia("(prefers-reduced-motion: reduce)");
  const scheme = win.matchMedia("(prefers-color-scheme: dark)");
  const probe = doc.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const readTheme = () => {
    let dark = settings.theme === "dark";
    if (settings.theme === "auto" && probe) {
      probe.fillStyle = win.getComputedStyle(root).color;
      probe.fillRect(0, 0, 1, 1);
      const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
      dark = r * 0.2126 + g * 0.7152 + b * 0.0722 > 127;
    }
    const page = dark ? "#0a0a0a" : "#ffffff";
    const ink = dark ? "#ffffff" : "#0a0a0a";
    stack.style.setProperty("--stack-paper", `color-mix(in oklab, ${page}, ${ink} 4%)`);
    stack.style.setProperty("--stack-ink", ink);
    stack.style.setProperty("--stack-edge", dark ? "none" : "0 1px 2px rgb(0 0 0 / 4%)");
    nav.style.color = ink;
  };

  let slots: HTMLElement[] = [];
  let ticks: HTMLButtonElement[] = [];
  let counter: HTMLElement | null = null;
  let height = 0;
  let enter = 0;
  let lift = 0;
  let shown = 0;
  let speed = 0;
  let last = 0;
  let raf = 0;
  let reported = -1;
  let visible = false;
  let disposed = false;

  function layout() {
    height = stack.offsetHeight;
    enter = height + Math.min(12, Math.max(0, (win.innerHeight - height) / 2 - 80));
    const steps = Math.max(1, Math.min(settings.depth, slots.length - 1));
    lift = Math.min(settings.peek, Math.max(0, (win.innerHeight - height) / 2 - 12) / steps);
  }

  function paint() {
    const { variant, scaleStep, dim, depth, borderRadius } = settings;
    const reduced = motion.matches;
    const lead = Math.round(shown);
    const stacked = variant === "stack" || variant === "deck" || variant === "reveal";
    const deck = variant === "deck";
    const reveal = variant === "reveal";
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      const offset = shown - i;
      const back = stacked && offset <= -1 && slots.length > 2;
      const t = reduced ? 0 : back ? offset + slots.length : offset;
      const far = back ? Math.min(slots.length - 2, depth) : depth;
      const hidden = reduced ? i !== lead : t <= -1 || t >= (stacked ? far + 1 : 1);
      if (slot.inert !== (lead !== i)) slot.inert = lead !== i;
      if (hidden) {
        if (slot.style.visibility !== "hidden") slot.style.visibility = "hidden";
        continue;
      }

      const incoming = t < 0;
      const u = clamp(Math.abs(t));
      const k = ease(u);
      const rank = Math.max(0, t) * (t < 1 ? u * (2 - u) : 1);
      const lean = i % 2 ? -1 : 1;
      let y = 0;
      let turn = 0;
      let tilt = 0;
      let scale = 1;
      let clip = "";
      let opacity = 1;
      let shade = incoming ? 0 : k;
      let blur = shade;
      let crop = 0;

      if (stacked) {
        const step = Math.min(far, rank) * (deck ? 0.8 : reveal ? 0.65 : 1);
        scale = Math.max(0.35, 1 - step * scaleStep);
        if (incoming) {
          const rise = u * u * (2.6 - 1.6 * u);
          if (reveal) {
            clip = `inset(${k * 100}% 0 0 round ${borderRadius}px)`;
            crop = -k;
          } else {
            y = rise * enter;
            const cut = Math.max(0, y - (enter - height));
            if (cut > 0) clip = `inset(0 0 ${cut}px round ${borderRadius}px)`;
            crop = k;
          }
          if (deck) turn = 3.2 * lean * k;
        } else {
          y = -lift * step - (height * (1 - scale)) / 2;
          if (deck) turn = Math.min(5.2, 3.1 * rank) * lean;
          opacity = 1 - ease(clamp(t - far));
          shade = clamp(k * 0.61 + (0.39 * rank) / depth);
          blur = k;
          crop = -k;
        }
      } else if (variant === "flip") {
        y = height * (incoming ? 0.19 : -0.19) * k;
        tilt = (incoming ? -61 : 61) * k;
        opacity = 1 - ease(clamp((k - 0.16) / 0.84));
        crop = incoming ? k : -k;
      } else if (variant === "zoom") {
        scale = 1 + (incoming ? -0.27 : 0.14) * k;
        opacity = incoming ? 1 - k : 1 - ease(clamp((k - 0.3) / 0.7));
        blur = k;
        crop = incoming ? -k : k;
      } else {
        opacity = incoming ? 1 - k : 1;
        shade = 0;
        crop = incoming ? k : -k;
      }

      slot.style.visibility = "visible";
      slot.style.zIndex = String(back ? i - slots.length : i);
      const zoom = Math.abs(crop) * settings.imageZoom;
      slot.style.setProperty(
        "--stack-image",
        `translate3d(0, ${-39 * crop * settings.imageZoom}%, 0) scale(${1 + zoom})`,
      );
      const caption = stacked ? 1 : 1 - ease(clamp((u - 0.16) / 0.34));
      slot.style.setProperty("--stack-caption", String(caption));
      slot.style.transform = `translate3d(0,${y}px,0) rotateX(${tilt}deg) rotate(${turn}deg) scale(${scale})`;
      slot.style.opacity = String(opacity);
      slot.style.clipPath = clip;
      const filter = shade * dim > 0 ? `brightness(${1 - dim * shade})` : "";
      slot.style.filter = (filter + (blur * settings.blur > 0 ? ` blur(${blur * settings.blur}px)` : "")).trim();
    }
    for (let i = 0; i < ticks.length; i++) {
      const tick = ticks[i];
      tick.style.setProperty("--fill", String(clamp(1 + shown - i)));
      tick.style.setProperty("--proximity", String(ease(1 - clamp(Math.abs(shown - i)))));
      if (i === lead) tick.setAttribute("aria-current", "step");
      else tick.removeAttribute("aria-current");
    }
    if (counter && counter.textContent !== label(lead + 1)) counter.textContent = label(lead + 1);
    if (slots.length && reported !== lead) {
      reported = lead;
      settings.onIndexChange?.(lead);
    }
  }

  function target() {
    const box = root.getBoundingClientRect();
    const length = Math.max(1, box.height - win.innerHeight);
    const position = clamp(-box.top / length) * Math.max(0, slots.length - 1);
    const nearest = Math.round(position);
    return motion.matches || Math.abs(position - nearest) * length < slots.length * 0.6 ? nearest : position;
  }

  function wake() {
    if (visible && !disposed && !raf) raf = win.requestAnimationFrame(frame);
  }

  function frame(time: number) {
    raf = 0;
    const dt = last ? clamp((time - last) / 1000, 0, 0.05) : 1 / 120;
    const goal = target();
    const gap = shown - goal;
    const rate = drag && pointer >= 0 ? 56 : 4 / Math.max(0.01, settings.smooth);
    const decay = Math.exp(-dt * rate);
    const velocity = clamp(speed, -rate * Math.abs(gap), rate * Math.abs(gap));
    const change = (velocity + rate * gap) * dt;
    speed = (velocity - rate * change) * decay;
    shown = clamp(goal + (gap + change) * decay, 0, Math.max(0, slots.length - 1));
    if (motion.matches || !settings.smooth || (Math.abs(shown - goal) < 0.00002 && Math.abs(speed) < 0.001)) {
      shown = goal;
      speed = 0;
      last = 0;
    } else {
      last = time;
      wake();
    }
    paint();
  }

  function select(index: number) {
    if (index < 0 || slots.length < 2) return;
    const box = root.getBoundingClientRect();
    const top = win.scrollY + box.top + ((box.height - win.innerHeight) * index) / (slots.length - 1);
    win.scrollTo({ top, behavior: "instant" });
    wake();
  }

  let pointer = -1;
  let startX = 0;
  let drag = false;
  let left = 0;
  let width = 0;

  function begin(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0 || !ticks.some((tick) => tick.contains(event.target as Node))) return;
    const first = ticks[0].getBoundingClientRect();
    const last = ticks[ticks.length - 1].getBoundingClientRect();
    left = first.left + first.width / 2;
    width = last.left + last.width / 2 - left;
    if (!width) return;
    startX = event.clientX;
    pointer = event.pointerId;
    (event.target as Element).setPointerCapture(pointer);
    drag = false;
  }

  function progress(event: PointerEvent) {
    return clamp((event.clientX - left) / width) * (ticks.length - 1);
  }

  function move(event: PointerEvent) {
    if (event.pointerId !== pointer) return;
    if (!drag && Math.abs(event.clientX - startX) < 5) return;
    drag = true;
    select(progress(event));
  }

  function end(event: PointerEvent) {
    if (event.pointerId !== pointer) return;
    if (drag) select(Math.round(event.type === "pointerup" ? progress(event) : shown));
    pointer = -1;
  }

  function click(event: MouseEvent) {
    if (drag && event.detail) return;
    const i = ticks.findIndex((tick) => tick.contains(event.target as Node));
    if (i >= 0) select(i);
  }

  function onKey(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const i = ticks.indexOf(event.target as HTMLButtonElement);
    if (i < 0) return;
    const keys: Record<string, number> = {
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      Home: 0,
      End: ticks.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = clamp(keys[event.key], 0, ticks.length - 1);
    ticks[next].focus({ preventScroll: true });
    select(next);
  }

  function resize() {
    layout();
    wake();
  }

  function sync(next: Settings) {
    settings = next;
    slots = Array.from(stack.children) as HTMLElement[];
    ticks = Array.from(nav.querySelectorAll("button"));
    counter = nav.querySelector("[data-current]");
    readTheme();
    layout();
    shown = clamp(shown, 0, Math.max(0, slots.length - 1));
    if (visible) paint();
    wake();
  }

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    last = speed = 0;
    if (visible) {
      shown = target();
      paint();
    } else {
      win.cancelAnimationFrame(raf);
      raf = 0;
    }
  });
  const resizeObserver = new ResizeObserver(resize);
  const themeObserver = new MutationObserver(readTheme);
  for (let el: HTMLElement | null = root; el; el = el.parentElement) {
    themeObserver.observe(el, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
  }
  sync(settings);
  intersection.observe(root);
  resizeObserver.observe(stack);
  nav.addEventListener("click", click);
  nav.addEventListener("lostpointercapture", end);
  nav.addEventListener("pointercancel", end);
  nav.addEventListener("pointerup", end);
  nav.addEventListener("pointermove", move);
  nav.addEventListener("pointerdown", begin);
  nav.addEventListener("keydown", onKey);
  motion.addEventListener("change", wake);
  scheme.addEventListener("change", readTheme);
  win.addEventListener("scroll", wake, { passive: true });
  win.addEventListener("resize", resize);

  return {
    sync,
    destroy() {
      disposed = true;
      win.cancelAnimationFrame(raf);
      intersection.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      nav.removeEventListener("click", click);
      nav.removeEventListener("lostpointercapture", end);
      nav.removeEventListener("pointercancel", end);
      nav.removeEventListener("pointerup", end);
      nav.removeEventListener("pointermove", move);
      nav.removeEventListener("pointerdown", begin);
      nav.removeEventListener("keydown", onKey);
      motion.removeEventListener("change", wake);
      scheme.removeEventListener("change", readTheme);
      win.removeEventListener("scroll", wake);
      win.removeEventListener("resize", resize);
    },
  };
}

export const ScrollStack = ({
  items = scrollStackItems,
  children,
  variant = "stack",
  scrollLength = 1,
  peek = 22,
  scaleStep = 0.07,
  blur = 0,
  dim = 0.28,
  smooth = 0.22,
  depth = 3,
  cardWidth = 880,
  cardHeight = 0.68,
  borderRadius = 24,
  perspective = 1400,
  showProgress = true,
  showCounter = true,
  thumbnails = true,
  imageZoom = 0.19,
  onIndexChange,
  className,
  theme = "auto",
  caption = "overlay",
  titleFont = "inherit",
  inset = 4,
  scrim = 0.94,
}: ScrollStackProps) => {
  const custom = Children.toArray(children).filter(isValidElement);
  const count = custom.length || items.length;
  const empty = count === 0;
  const hud = count > 1 && (showProgress || showCounter);
  const radius = Math.max(0, borderRadius);
  const gap = Math.max(0, inset);
  const prints = thumbnails && !custom.length && items.every((item) => item.image);
  const root = useRef<HTMLElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLDivElement>(null);
  const controller = useRef<ReturnType<typeof watchStack> | null>(null);
  const settings = {
    variant,
    peek: Math.max(0, peek),
    scaleStep: clamp(scaleStep, 0, 0.4),
    blur: Math.max(0, blur),
    dim: clamp(dim),
    smooth: clamp(smooth),
    depth: Math.max(1, Math.round(depth)),
    borderRadius: radius,
    imageZoom: clamp(imageZoom),
    theme,
    onIndexChange,
  };
  const latest = useRef(settings);

  useLayoutEffect(() => {
    latest.current = settings;
    controller.current?.sync(settings);
  });

  useLayoutEffect(() => {
    if (empty || !root.current || !stack.current || !nav.current) return;
    const current = watchStack(root.current, stack.current, nav.current, latest.current);
    controller.current = current;
    return () => {
      current.destroy();
      controller.current = null;
    };
  }, [empty]);

  if (!count) return null;

  const cards = custom.length
    ? custom
    : items.map((item, i) => {
        const overlay = caption === "overlay" && Boolean(item.image) && Boolean(item.title || item.body);
        const ink = overlay ? "#fff" : "var(--stack-ink)";

        const copy = (item.title || item.body) && (
          <div
            className="relative z-10 flex min-h-0 flex-col items-start"
            style={{
              padding: overlay ? "clamp(16px, min(5cqw, 9cqh), 48px)" : "clamp(12px, 3.4cqw, 26px)",
              gap: "clamp(6px, min(1.7cqw, 3cqh), 16px)",
              color: ink,
              opacity: "var(--stack-caption,1)",
            }}
          >
            {item.title && (
              <h3
                className="m-0 text-balance font-medium leading-[1.04] tracking-[-0.025em]"
                style={{
                  fontSize: overlay
                    ? "clamp(23px, min(5.4cqw + 6px, 10.8cqh), 56px)"
                    : "clamp(22px, min(4.5cqw + 6px, 8cqh), 44px)",
                  fontFamily: titleFont,
                }}
              >
                {item.title}
              </h3>
            )}
            {item.body && (
              <p
                className="m-0 max-w-[46ch] text-balance leading-[1.48] opacity-90"
                style={{ fontSize: "clamp(13px, min(1cqw + 8.5px, 4cqh), 17px)" }}
              >
                {item.body}
              </p>
            )}
          </div>
        );
        return (
          <article
            key={i}
            className="relative flex h-full w-full flex-col justify-end overflow-hidden"
            style={{
              padding: gap,
              borderRadius: radius,
              background: "var(--stack-paper)",
              containerType: "size",
            }}
          >
            {item.image && (
              <div
                className="relative flex min-h-0 flex-1 flex-col justify-end overflow-hidden"
                style={{
                  borderRadius: Math.max(0, radius - gap),
                  boxShadow: "var(--stack-edge)",
                  background: "#23272d",
                }}
              >
                <img
                  className="absolute inset-0 h-full w-full object-cover"
                  src={item.image}
                  alt={item.alt ?? ""}
                  draggable={false}
                  loading={i < 5 ? "eager" : "lazy"}
                  decoding="async"
                  style={{ objectPosition: item.imagePosition, transform: "var(--stack-image)" }}
                />
                {overlay && (
                  <span
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(0deg, #02050aea, #03081266 45%, transparent 85%), linear-gradient(57deg, #0408108f, transparent 70%)",
                      opacity: clamp(scrim),
                    }}
                  />
                )}
                {overlay && copy}
              </div>
            )}
            {!overlay && copy}
          </article>
        );
      });

  return (
    <section
      ref={root}
      aria-label="Scrolling card stack"
      className={cn("relative w-full", className)}
      style={{ height: `${100 + (count - 1) * Math.max(0.2, scrollLength) * 100}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-x-0 top-0 overflow-hidden px-4 sm:px-8" style={{ bottom: 0 }}>
          <div className="flex h-screen items-center justify-center">
            <div
              ref={stack}
              className="relative w-full"
              style={{
                maxWidth: Math.max(200, cardWidth),
                height: `min(${clamp(cardHeight, 0.2, 0.95) * 100}vh, 100vh - ${hud ? 180 : 32}px)`,
                perspective: Math.max(200, perspective),
              }}
            >
              {cards.map((card, i) => (
                <div
                  key={i}
                  inert={i !== 0}
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    zIndex: i,
                    visibility: i === 0 ? "visible" : "hidden",
                    borderRadius: radius,
                    boxShadow: "0 1px 2px #0000000a, 0 8px 22px -12px #00000054",
                  }}
                >
                  {card}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div
          ref={nav}
          className="absolute inset-x-0 flex h-11 items-center justify-center gap-4 px-4"
          style={{ bottom: `clamp(2px, ${(1 - clamp(cardHeight, 0.2, 0.95)) * 25}vh - 26px, 26px)` }}
          hidden={!hud}
        >
          {showProgress && count > 1 && (
            <div role="group" aria-label="Go to card" className="flex min-w-0">
              {cards.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className="group flex h-11 flex-col gap-1 cursor-pointer items-center justify-center rounded-md border-none bg-transparent p-0.5 text-current focus-visible:outline-2"
                  style={{ touchAction: "pan-y", width: prints ? 52 : 44 }}
                  aria-label={`Card ${i + 1} of ${count}${!custom.length && (items[i].title || items[i].alt) ? `, ${items[i].title ?? items[i].alt}` : ""}`}
                >
                  {prints && (
                    <span
                      className="relative block h-8 w-full overflow-hidden rounded-md"
                      style={{
                        opacity: "calc(.5 + var(--proximity, 0) * .5)",
                        transform: "translateY(calc(-2px * var(--proximity, 0)))",
                      }}
                    >
                      <img
                        alt=""
                        src={items[i].image}
                        draggable={false}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
                        style={{ objectPosition: items[i].imagePosition }}
                      />
                    </span>
                  )}
                  <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-current/20 transition-transform duration-200 group-hover:scale-y-[1.65] group-focus-visible:scale-y-[1.65] motion-reduce:transition-none">
                    <span
                      className="absolute inset-0 origin-left rounded-full bg-current"
                      style={{
                        transform: `scaleX(var(--fill, ${i === 0 ? 1 : 0}))`,
                        backgroundColor: !custom.length ? items[i].accent : undefined,
                      }}
                    />
                  </span>
                </button>
              ))}
            </div>
          )}
          {showCounter && count > 1 && (
            <span className="shrink-0 font-mono text-xs font-medium tabular-nums tracking-[0.07em]">
              <span data-current="">01</span>
              <span className="opacity-60"> / {label(count)}</span>
            </span>
          )}
        </div>
      </div>
    </section>
  );
};

export default ScrollStack;
