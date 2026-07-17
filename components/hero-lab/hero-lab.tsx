"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";

type Rect = {
  x: number;
  y: number;
  w: number;
  h: number;
};

type HeroLabConfig = {
  canvas: { w: number; h: number };
  blue: string;
  nav: Rect & { font: number; gap: number };
  logo: Rect;
  title: Rect & { font: number; line: number; weight: number; ofWeight: number };
  copy: Rect & { font: number; line: number; weight: number };
  button1: Rect & { font: number; radius: number };
  button2: Rect & { font: number; radius: number };
  piano: Rect & { objectX: number; objectY: number };
  badge: Rect;
  band: Rect;
  card1: Rect & { radius: number; font: number; buttonFont: number };
  card2: Rect & { radius: number; font: number; buttonFont: number };
  card3: Rect & { radius: number; font: number; buttonFont: number };
};

type EditableKey = Exclude<keyof HeroLabConfig, "canvas" | "blue">;

const storageKey = "rj-hero-lab-config-v1";

const defaultConfig: HeroLabConfig = {
  canvas: { w: 1436, h: 1064 },
  blue: "#102f73",
  nav: { x: 770, y: 28, w: 624, h: 38, font: 19, gap: 58 },
  logo: { x: 42, y: 39, w: 90, h: 90 },
  title: { x: 40, y: 184, w: 330, h: 86, font: 40, line: 1.14, weight: 900, ofWeight: 300 },
  copy: { x: 40, y: 302, w: 292, h: 132, font: 21, line: 1.35, weight: 500 },
  button1: { x: 40, y: 457, w: 229, h: 56, font: 25, radius: 38 },
  button2: { x: 40, y: 528, w: 164, h: 54, font: 25, radius: 36 },
  piano: { x: 407, y: 83, w: 984, h: 644, objectX: 50, objectY: 50 },
  badge: { x: 1249, y: 564, w: 140, h: 140 },
  band: { x: 0, y: 810, w: 1436, h: 254 },
  card1: { x: 355, y: 854, w: 214, h: 163, radius: 62, font: 25, buttonFont: 25 },
  card2: { x: 613, y: 854, w: 214, h: 163, radius: 62, font: 25, buttonFont: 25 },
  card3: { x: 872, y: 854, w: 214, h: 163, radius: 62, font: 25, buttonFont: 25 }
};

const editableLabels: Array<[EditableKey, string]> = [
  ["nav", "Nav"],
  ["logo", "Logo"],
  ["title", "Title"],
  ["copy", "Copy"],
  ["button1", "Ask Button"],
  ["button2", "About Button"],
  ["piano", "Piano Photo"],
  ["badge", "Award Badge"],
  ["band", "Blue Band"],
  ["card1", "School Card"],
  ["card2", "Adult Card"],
  ["card3", "Calendar Card"]
];

export function HeroLab() {
  const [config, setConfig] = useState<HeroLabConfig>(defaultConfig);
  const [selected, setSelected] = useState<EditableKey>("piano");
  const [copied, setCopied] = useState(false);
  const [showOutline, setShowOutline] = useState(true);
  const [zoom, setZoom] = useState(0.72);
  const drag = useRef<{ key: EditableKey; dx: number; dy: number } | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    if (!saved) return;
    try {
      setConfig(mergeConfig(defaultConfig, JSON.parse(saved)));
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    function onPointerMove(event: PointerEvent) {
      if (!drag.current) return;
      const canvas = document.getElementById("hero-lab-canvas");
      if (!canvas) return;
      const box = canvas.getBoundingClientRect();
      const scale = box.width / config.canvas.w;
      const nextX = Math.round((event.clientX - box.left) / scale - drag.current.dx);
      const nextY = Math.round((event.clientY - box.top) / scale - drag.current.dy);
      updateRect(drag.current.key, { x: nextX, y: nextY });
    }

    function onPointerUp() {
      drag.current = null;
    }

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  });

  const output = useMemo(() => JSON.stringify(config, null, 2), [config]);
  const selectedValue = config[selected] as Record<string, number>;

  function updateRect(key: EditableKey, patch: Partial<Record<string, number>>) {
    setConfig((current) => ({
      ...current,
      [key]: {
        ...(current[key] as Record<string, number>),
        ...patch
      }
    }));
  }

  function startDrag(key: EditableKey, event: React.PointerEvent<HTMLElement>) {
    const canvas = document.getElementById("hero-lab-canvas");
    if (!canvas) return;
    const box = canvas.getBoundingClientRect();
    const scale = box.width / config.canvas.w;
    const item = config[key] as Rect;
    setSelected(key);
    drag.current = {
      key,
      dx: (event.clientX - box.left) / scale - item.x,
      dy: (event.clientY - box.top) / scale - item.y
    };
  }

  async function copyValues() {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  function reset() {
    setConfig(defaultConfig);
    setSelected("piano");
  }

  return (
    <main className="min-h-screen bg-[#f4f4f4] text-black">
      <div className="grid min-h-screen grid-cols-1 xl:grid-cols-[1fr_380px]">
        <section className="overflow-auto p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-white p-3 shadow-sm">
            <div>
              <h1 className="text-xl font-bold">Hero Lab</h1>
              <p className="text-sm text-black/60">Drag pieces on the canvas, tune numbers on the right, then copy values.</p>
            </div>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={showOutline} onChange={(event) => setShowOutline(event.target.checked)} />
                outlines
              </label>
              <label className="flex items-center gap-2 text-sm">
                zoom
                <input
                  type="range"
                  min="0.35"
                  max="1"
                  step="0.01"
                  value={zoom}
                  onChange={(event) => setZoom(Number(event.target.value))}
                />
              </label>
            </div>
          </div>

          <div className="overflow-auto rounded-lg bg-neutral-200 p-4">
            <div
              style={{
                width: config.canvas.w * zoom,
                height: config.canvas.h * zoom
              }}
            >
              <div
                id="hero-lab-canvas"
                className="relative origin-top-left overflow-hidden bg-white shadow-xl"
                style={{
                  width: config.canvas.w,
                  height: config.canvas.h,
                  transform: `scale(${zoom})`
                }}
              >
                <HeroNav item={config.nav} blue={config.blue} selected={selected === "nav"} outline={showOutline} onPointerDown={(event) => startDrag("nav", event)} />
                <LabImage
                  src="/RJLogo.png"
                  alt="Logo"
                  item={config.logo}
                  selected={selected === "logo"}
                  outline={showOutline}
                  onPointerDown={(event) => startDrag("logo", event)}
                />
                <HeroTitle item={config.title} selected={selected === "title"} outline={showOutline} onPointerDown={(event) => startDrag("title", event)} />
                <HeroCopy item={config.copy} selected={selected === "copy"} outline={showOutline} onPointerDown={(event) => startDrag("copy", event)} />
                <HeroButton item={config.button1} blue={config.blue} selected={selected === "button1"} outline={showOutline} onPointerDown={(event) => startDrag("button1", event)}>
                  Ask about Lessons
                </HeroButton>
                <HeroButton item={config.button2} blue={config.blue} selected={selected === "button2"} outline={showOutline} onPointerDown={(event) => startDrag("button2", event)}>
                  About René
                </HeroButton>
                <LabImage
                  src="/Piano photo.jpg"
                  alt="Piano"
                  item={config.piano}
                  objectX={config.piano.objectX}
                  objectY={config.piano.objectY}
                  selected={selected === "piano"}
                  outline={showOutline}
                  onPointerDown={(event) => startDrag("piano", event)}
                />
                <LabImage
                  src="/Arlington-Best.png"
                  alt="Badge"
                  item={config.badge}
                  selected={selected === "badge"}
                  outline={showOutline}
                  onPointerDown={(event) => startDrag("badge", event)}
                />
                <HeroBand item={config.band} blue={config.blue} selected={selected === "band"} outline={showOutline} onPointerDown={(event) => startDrag("band", event)} />
                <HeroCard item={config.card1} blue={config.blue} selected={selected === "card1"} outline={showOutline} onPointerDown={(event) => startDrag("card1", event)} title="School-Aged Lessons" cta="Learn More" />
                <HeroCard item={config.card2} blue={config.blue} selected={selected === "card2"} outline={showOutline} onPointerDown={(event) => startDrag("card2", event)} title="Adult Lessons" cta="Learn More" />
                <HeroCard item={config.card3} blue={config.blue} selected={selected === "card3"} outline={showOutline} onPointerDown={(event) => startDrag("card3", event)} title="Studio Calendar" cta="View Here" />
              </div>
            </div>
          </div>
        </section>

        <aside className="border-l border-black/10 bg-white p-5 xl:h-screen xl:overflow-auto">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold">Controls</h2>
            <button className="rounded-md border border-black/20 px-3 py-2 text-sm font-semibold" onClick={reset}>
              Reset
            </button>
          </div>

          <label className="mt-4 grid gap-2 text-sm font-semibold">
            Selected piece
            <select
              value={selected}
              onChange={(event) => setSelected(event.target.value as EditableKey)}
              className="rounded-md border border-black/20 px-3 py-2"
            >
              {editableLabels.map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <div className="mt-5 grid gap-3">
            {Object.entries(selectedValue).map(([key, value]) => (
              <NumberControl
                key={key}
                label={key}
                value={value}
                min={controlMin(key)}
                max={controlMax(key, config)}
                step={key === "line" ? 0.01 : 1}
                onChange={(next) => updateRect(selected, { [key]: next })}
              />
            ))}
          </div>

          <label className="mt-5 grid gap-2 text-sm font-semibold">
            Blue
            <input
              type="color"
              value={config.blue}
              onChange={(event) => setConfig((current) => ({ ...current, blue: event.target.value }))}
              className="h-10 w-full rounded-md border border-black/20"
            />
          </label>

          <button className="mt-5 w-full rounded-md bg-studioBlue px-4 py-3 font-bold text-white" onClick={copyValues}>
            {copied ? "Copied" : "Copy Values"}
          </button>

          <p className="mt-3 text-sm leading-6 text-black/60">
            Paste these values back into chat. I’ll apply them to the real homepage and keep the lab available for another pass.
          </p>

          <textarea
            readOnly
            value={output}
            className="mt-4 h-[320px] w-full rounded-md border border-black/20 bg-neutral-50 p-3 font-mono text-xs"
          />
        </aside>
      </div>
    </main>
  );
}

function frameStyle(item: Rect, selected: boolean, outline: boolean): React.CSSProperties {
  return {
    left: item.x,
    top: item.y,
    width: item.w,
    height: item.h,
    outline: outline ? `2px ${selected ? "solid #ff3b30" : "dashed rgba(0,0,0,.22)"}` : "none"
  };
}

function HeroNav({
  item,
  blue,
  selected,
  outline,
  onPointerDown
}: {
  item: HeroLabConfig["nav"];
  blue: string;
  selected: boolean;
  outline: boolean;
  onPointerDown: (event: React.PointerEvent<HTMLElement>) => void;
}) {
  return (
    <nav
      className="absolute z-20 flex cursor-move items-center justify-between"
      style={{ ...frameStyle(item, selected, outline), gap: item.gap, fontSize: item.font }}
      onPointerDown={onPointerDown}
    >
      {["Lessons", "About", "Calendar", "Resources", "Contact"].map((label) => (
        <span key={label} className="font-medium" style={{ color: selected ? blue : "black" }}>
          {label}
        </span>
      ))}
    </nav>
  );
}

function LabImage({
  src,
  alt,
  item,
  objectX = 50,
  objectY = 50,
  selected,
  outline,
  onPointerDown
}: {
  src: string;
  alt: string;
  item: Rect;
  objectX?: number;
  objectY?: number;
  selected: boolean;
  outline: boolean;
  onPointerDown: (event: React.PointerEvent<HTMLElement>) => void;
}) {
  return (
    <div className="absolute z-10 cursor-move overflow-hidden" style={frameStyle(item, selected, outline)} onPointerDown={onPointerDown}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={`${Math.max(item.w, 1)}px`}
        draggable={false}
        className="object-cover"
        style={{ objectPosition: `${objectX}% ${objectY}%` }}
      />
    </div>
  );
}

function HeroTitle({
  item,
  selected,
  outline,
  onPointerDown
}: {
  item: HeroLabConfig["title"];
  selected: boolean;
  outline: boolean;
  onPointerDown: (event: React.PointerEvent<HTMLElement>) => void;
}) {
  return (
    <div className="absolute z-20 cursor-move" style={frameStyle(item, selected, outline)} onPointerDown={onPointerDown}>
      <h2 style={{ fontSize: item.font, lineHeight: item.line, fontWeight: item.weight, letterSpacing: ".01em" }}>
        Piano Studio <span style={{ fontWeight: item.ofWeight }}>of</span>
        <span className="block">Rene Johnson</span>
      </h2>
    </div>
  );
}

function HeroCopy({
  item,
  selected,
  outline,
  onPointerDown
}: {
  item: HeroLabConfig["copy"];
  selected: boolean;
  outline: boolean;
  onPointerDown: (event: React.PointerEvent<HTMLElement>) => void;
}) {
  return (
    <p
      className="absolute z-20 cursor-move"
      style={{ ...frameStyle(item, selected, outline), fontSize: item.font, lineHeight: item.line, fontWeight: item.weight }}
      onPointerDown={onPointerDown}
    >
      Comprehensive piano instruction for school-age students and adults, with festivals, recitals, theory, technique, and
      musical growth woven into weekly lessons.
    </p>
  );
}

function HeroButton({
  item,
  blue,
  selected,
  outline,
  onPointerDown,
  children
}: {
  item: HeroLabConfig["button1"];
  blue: string;
  selected: boolean;
  outline: boolean;
  onPointerDown: (event: React.PointerEvent<HTMLElement>) => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="absolute z-20 flex cursor-move items-center whitespace-nowrap px-3 text-white"
      style={{
        ...frameStyle(item, selected, outline),
        background: blue,
        borderTopRightRadius: item.radius,
        fontSize: item.font,
        lineHeight: 1
      }}
      onPointerDown={onPointerDown}
    >
      {children}
    </div>
  );
}

function HeroBand({
  item,
  blue,
  selected,
  outline,
  onPointerDown
}: {
  item: Rect;
  blue: string;
  selected: boolean;
  outline: boolean;
  onPointerDown: (event: React.PointerEvent<HTMLElement>) => void;
}) {
  return (
    <div
      className="absolute z-0 cursor-move border-t-2 border-black"
      style={{ ...frameStyle(item, selected, outline), background: blue }}
      onPointerDown={onPointerDown}
    />
  );
}

function HeroCard({
  item,
  blue,
  selected,
  outline,
  onPointerDown,
  title,
  cta
}: {
  item: HeroLabConfig["card1"];
  blue: string;
  selected: boolean;
  outline: boolean;
  onPointerDown: (event: React.PointerEvent<HTMLElement>) => void;
  title: string;
  cta: string;
}) {
  return (
    <div
      className="absolute z-20 flex cursor-move flex-col items-center justify-end bg-white px-7 pb-4 text-center"
      style={{
        ...frameStyle(item, selected, outline),
        borderTopLeftRadius: item.radius,
        borderTopRightRadius: item.radius
      }}
      onPointerDown={onPointerDown}
    >
      <strong style={{ fontSize: item.font, lineHeight: 1.08 }}>{title}</strong>
      <span
        className="mt-5 px-5 pb-2 pt-4 text-white"
        style={{
          background: blue,
          borderTopLeftRadius: 32,
          borderTopRightRadius: 32,
          fontSize: item.buttonFont,
          lineHeight: 1
        }}
      >
        {cta}
      </span>
    </div>
  );
}

function NumberControl({
  label,
  value,
  min,
  max,
  step,
  onChange
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="flex items-center justify-between gap-2">
        <span className="font-semibold">{label}</span>
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(event) => onChange(Number(event.target.value))}
          className="w-24 rounded-md border border-black/20 px-2 py-1"
        />
      </span>
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

function controlMin(key: string) {
  if (key === "line") return 0.8;
  if (key === "weight" || key === "ofWeight") return 100;
  if (key === "x" || key === "y") return -200;
  return 0;
}

function controlMax(key: string, config: HeroLabConfig) {
  if (key === "x") return config.canvas.w + 200;
  if (key === "y") return config.canvas.h + 200;
  if (key === "w") return config.canvas.w;
  if (key === "h") return config.canvas.h;
  if (key === "line") return 2.2;
  if (key === "weight" || key === "ofWeight") return 1000;
  if (key === "objectX" || key === "objectY") return 100;
  if (key === "gap") return 140;
  if (key === "font" || key === "buttonFont") return 90;
  if (key === "radius") return 140;
  return 1000;
}

function mergeConfig(base: HeroLabConfig, saved: unknown): HeroLabConfig {
  if (!saved || typeof saved !== "object") return base;
  const result = { ...base };
  for (const key of Object.keys(base) as Array<keyof HeroLabConfig>) {
    const savedValue = (saved as Record<string, unknown>)[key];
    if (savedValue && typeof savedValue === "object") {
      result[key] = { ...(base[key] as object), ...(savedValue as object) } as never;
    } else if (typeof savedValue === "string" && key === "blue") {
      result[key] = savedValue as never;
    }
  }
  return result;
}
