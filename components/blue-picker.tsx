"use client";

import { useEffect, useState } from "react";
import { Palette, X } from "lucide-react";

const blueOptions = [
  { name: "Navy Blue", hex: "#102f73", rgb: "16 47 115" },
  { name: "Classic Studio", hex: "#1119a8", rgb: "17 25 168" },
  { name: "Deep Cobalt", hex: "#163a9f", rgb: "22 58 159" },
  { name: "Current Royal", hex: "#0509b8", rgb: "5 9 184" }
];

const storageKey = "rj-studio-blue-v2";

export function BluePicker() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(blueOptions[0].rgb);

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    const initial = blueOptions.find((option) => option.rgb === saved)?.rgb ?? blueOptions[0].rgb;
    applyBlue(initial);
    setSelected(initial);
  }, []);

  function applyBlue(rgb: string) {
    document.documentElement.style.setProperty("--studio-blue", rgb);
    window.localStorage.setItem(storageKey, rgb);
    setSelected(rgb);
  }

  return (
    <div className="no-print fixed bottom-4 left-4 z-[90]">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-t-[28px] border-2 border-black bg-white px-4 pb-3 pt-4 text-sm font-black text-black shadow-[4px_4px_0_rgba(0,0,0,0.18)]"
      >
        <Palette size={17} />
        Blue
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-[100] bg-black/25 p-4">
          <div className="absolute bottom-4 left-4 w-[min(420px,calc(100vw-2rem))] border-2 border-black bg-white p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Design preview</p>
                <h2 className="mt-2 text-2xl font-black">Choose a studio blue</h2>
                <p className="mt-2 text-sm font-medium leading-6 text-black/65">
                  This updates the page live and saves in this browser while you compare options.
                </p>
              </div>
              <button type="button" onClick={() => setIsOpen(false)} className="border-2 border-black p-2" aria-label="Close blue picker">
                <X size={18} />
              </button>
            </div>

            <div className="mt-5 grid gap-3">
              {blueOptions.map((option) => (
                <button
                  key={option.rgb}
                  type="button"
                  onClick={() => applyBlue(option.rgb)}
                  className={`flex items-center justify-between gap-4 border-2 p-3 text-left transition ${
                    selected === option.rgb ? "border-black" : "border-black/20 hover:border-black"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="h-10 w-10 rounded-full border-2 border-black" style={{ background: option.hex }} />
                    <span>
                      <span className="block font-black">{option.name}</span>
                      <span className="block text-sm font-medium text-black/60">{option.hex}</span>
                    </span>
                  </span>
                  {selected === option.rgb ? <span className="text-sm font-black text-studioBlue">Selected</span> : null}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
