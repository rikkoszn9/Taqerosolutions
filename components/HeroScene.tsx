"use client";

import { useEffect, useRef, useState } from "react";
import type { SceneHandle } from "@/lib/scene";

export const DEMO_EVENT = "taqero:demo";

const objects = [
  { name: "Chatbot", cta: "Try the chatbot", glow: "#2f5bff" },
  { name: "Leads", cta: "Try lead scoring", glow: "#8467f0" },
  { name: "Inbox", cta: "Try the inbox", glow: "#6f8cff" },
];

/** Three 3D objects, one per system. Each one opens its demo. */
export function HeroScene() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<SceneHandle | null>(null);
  const current = useRef(0);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    current.current = active;
    scene.current?.setActive(active);
  }, [active]);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let cancelled = false;
    // The 3D code is loaded after the page, so text and buttons never wait for it.
    import("@/lib/scene")
      .then(({ createScene }) => {
        if (cancelled) return;
        scene.current = createScene(el, {
          reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
          onReady: () => setReady(true),
          onSwipe: (i) => {
            setTouched(true);
            setActive(i);
          },
          onOpen: () => openDemo(current.current),
        });
        scene.current.setActive(current.current);
      })
      .catch(() => {
        // No WebGL: the still picture stays.
      });
    return () => {
      cancelled = true;
      scene.current?.destroy();
      scene.current = null;
    };
  }, []);

  // Introduce each object once, then rest. Stops as soon as someone interacts.
  useEffect(() => {
    if (!ready || touched || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = [1, 2, 0].map((next, i) => setTimeout(() => setActive(next), 3200 * (i + 1)));
    return () => timers.forEach(clearTimeout);
  }, [ready, touched]);

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[46%] -z-10 aspect-square w-[min(44rem,120vw)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 blur-[90px] transition-colors duration-1000"
        style={{ backgroundColor: objects[active].glow }}
      />
      <div className="relative h-[clamp(11rem,calc(100svh-26.5rem),26rem)] lg:h-[clamp(20rem,54svh,36rem)]">
        <img
          src="/hero-objects.webp"
          alt=""
          width={900}
          height={721}
          className={`pointer-events-none absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 transition-opacity duration-500 ${ready ? "opacity-0" : ""}`}
        />
        <canvas
          ref={canvas}
          aria-hidden="true"
          className={`absolute inset-0 size-full cursor-grab touch-pan-y select-none transition-opacity duration-500 active:cursor-grabbing ${ready ? "" : "opacity-0"}`}
        />
      </div>

      <div className="relative mx-auto flex w-fit flex-col items-center gap-3 px-5 sm:gap-4">
        <div role="group" aria-label="Choose a system" className="glass flex gap-1 rounded-full p-1.5">
          {objects.map((o, i) => (
            <button
              key={o.name}
              type="button"
              aria-pressed={i === active}
              onClick={() => {
                setTouched(true);
                setActive(i);
              }}
              className="press min-h-11 rounded-full px-4 font-medium text-[#c6c9d2] transition-colors hover:text-white aria-pressed:bg-white aria-pressed:text-black sm:px-6"
            >
              {o.name}
            </button>
          ))}
        </div>
        <a
          href="#work"
          onClick={() => openDemo(active, false)}
          className="press inline-flex min-h-13 items-center justify-center rounded-full bg-volt px-9 text-lg font-medium shadow-[0_0_3rem_#2f5bff90] transition-colors hover:bg-volt-deep"
        >
          {objects[active].cta}
        </a>
      </div>
    </div>
  );
}

function openDemo(index: number, scroll = true) {
  window.dispatchEvent(new CustomEvent(DEMO_EVENT, { detail: index }));
  if (scroll) document.getElementById("work")?.scrollIntoView();
}
