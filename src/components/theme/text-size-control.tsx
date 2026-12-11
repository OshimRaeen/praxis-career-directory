"use client";

import { useEffect, useState } from "react";

const SCALES = ["sm", "md", "lg", "xl"] as const;
type TextScale = (typeof SCALES)[number];

const SCALE_LABELS: Record<TextScale, string> = {
  sm: "92%",
  md: "100%",
  lg: "112%",
  xl: "122%",
};

const STORAGE_KEY = "praxis-text-scale";

function isValidScale(value: string | null): value is TextScale {
  return value !== null && (SCALES as readonly string[]).includes(value);
}

export function TextSizeControl() {
  const [scale, setScale] = useState<TextScale>("md");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const initial: TextScale = isValidScale(saved) ? saved : "md";
    setScale(initial);
    document.documentElement.dataset.textScale = initial;
    setMounted(true);
  }, []);

  const applyScale = (next: TextScale) => {
    setScale(next);
    document.documentElement.dataset.textScale = next;
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  const currentIndex = SCALES.indexOf(scale);
  const canDecrease = currentIndex > 0;
  const canIncrease = currentIndex < SCALES.length - 1;

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-6 w-[92px] rounded border border-white/15 bg-white/5"
      />
    );
  }

  return (
    <div
      role="group"
      aria-label="Text size controls"
      className="inline-flex h-6 items-center divide-x divide-white/15 overflow-hidden rounded border border-white/20 bg-white/5 text-white/90"
    >
      <button
        type="button"
        disabled={!canDecrease}
        onClick={() => canDecrease && applyScale(SCALES[currentIndex - 1])}
        aria-label="Decrease text size"
        title="Decrease text size"
        className="flex h-full items-center justify-center px-2 text-[11px] font-semibold transition-colors hover:bg-white/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
      >
        A−
      </button>

      <button
        type="button"
        onClick={() => applyScale("md")}
        aria-label={`Reset text size (currently ${SCALE_LABELS[scale]})`}
        title="Reset to default text size"
        className="tabular-nums-strict flex h-full min-w-[38px] items-center justify-center px-1 font-mono text-[10px] font-medium text-white/80 transition-colors hover:bg-white/15 hover:text-white"
      >
        {SCALE_LABELS[scale]}
      </button>

      <button
        type="button"
        disabled={!canIncrease}
        onClick={() => canIncrease && applyScale(SCALES[currentIndex + 1])}
        aria-label="Increase text size"
        title="Increase text size"
        className="flex h-full items-center justify-center px-2 text-[11px] font-semibold transition-colors hover:bg-white/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
      >
        A+
      </button>
    </div>
  );
}