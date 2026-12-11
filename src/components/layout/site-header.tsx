"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  Compass,
  Path,
} from "@phosphor-icons/react";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { TextSizeControl } from "@/components/theme/text-size-control";

export type WorkspaceTab = "directory" | "board" | "roadmap";

interface SiteHeaderProps {
  activeTab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
  totalListings: number;
}

const NAV_ITEMS: {
  id: WorkspaceTab;
  label: string;
  icon: typeof Compass;
}[] = [
  { id: "directory", label: "Career Atlas", icon: Compass },
  { id: "board", label: "Job Board", icon: Briefcase },
  { id: "roadmap", label: "AI Roadmap", icon: Path },
];

const TOP_LOCK_PX = 48;
const SCROLL_DELTA_PX = 4;
const IDLE_DELAY_MS = 250;

export function SiteHeader({
  activeTab,
  onTabChange,
  totalListings,
}: SiteHeaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const isInteractingRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollYRef.current);
      lastScrollYRef.current = currentY;

      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }

      // Always keep header visible near the top or while interacting with it
      if (currentY < TOP_LOCK_PX || isInteractingRef.current) {
        setIsVisible(true);
        return;
      }

      // Ignore tiny trackpad jitter; hide on deliberate scroll
      if (delta >= SCROLL_DELTA_PX) {
        setIsVisible(false);
      }

      // Bring header back once scrolling stops
      idleTimerRef.current = setTimeout(() => {
        setIsVisible(true);
      }, IDLE_DELAY_MS);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
    };
  }, []);

  const renderNav = (layoutPrefix: string) => (
    <nav
      aria-label="Workspace views"
      className="inline-flex items-center gap-1 rounded-lg border border-line-hairline bg-surface-tint p-1"
    >
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onTabChange(id)}
            className={`relative flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              isActive
                ? "text-brand-navy"
                : "text-ink-muted hover:text-brand-navy"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={`${layoutPrefix}-tab-pill`}
                transition={{ type: "spring", stiffness: 460, damping: 36 }}
                className="absolute inset-0 rounded-md bg-surface-paper shadow-[0_1px_2px_rgba(16,42,67,0.08)] ring-1 ring-line-hairline"
              />
            )}
            <Icon
              size={15}
              weight={isActive ? "duotone" : "regular"}
              className={`relative z-10 shrink-0 ${
                isActive ? "text-brand-orange" : "text-ink-muted"
              }`}
            />
            <span className="relative z-10">{label}</span>
            {id === "board" && (
              <span className="relative z-10 hidden rounded bg-surface-tint px-1.5 py-0.5 font-mono text-[11px] font-medium text-ink-muted sm:inline">
                {totalListings}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );

  return (
    <motion.header
      initial={false}
      animate={{
        y: isVisible ? "0%" : "-100%",
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => {
        isInteractingRef.current = true;
        setIsVisible(true);
      }}
      onMouseLeave={() => {
        isInteractingRef.current = false;
      }}
      onFocusCapture={() => {
        isInteractingRef.current = true;
        setIsVisible(true);
      }}
      onBlurCapture={() => {
        isInteractingRef.current = false;
      }}
      className={`sticky top-0 z-40 bg-surface-paper/95 backdrop-blur-md will-change-transform ${
        isVisible ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* Top Praxis utility strip */}
      <div className="border-b border-white/10 bg-brand-navy text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <p className="hidden truncate text-white/85 md:block">
            Real compensation benchmarks &amp; career outcomes for Praxis
            apprentices and mentees.
          </p>
          <p className="truncate text-white/85 md:hidden">
            Praxis Career Outcomes
          </p>

          <div className="flex shrink-0 items-center gap-3">
            <TextSizeControl />
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <a
              href="https://praxis.birthdaymessaging.io"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-[#38bdf8] underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <span>Main Platform</span>
              <ArrowUpRight size={13} weight="bold" />
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="border-b border-line-hairline">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          {/* Left: Logo + Brand */}
          <button
            type="button"
            onClick={() => onTabChange("directory")}
            className="group flex shrink-0 items-center gap-2.5 text-left focus:outline-none"
          >
            <Image
              src="/logo.png"
              alt="Praxis logo"
              width={36}
              height={36}
              priority
              className="h-9 w-9 rounded-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
            <div className="flex items-baseline gap-2 whitespace-nowrap">
              <span className="text-base font-bold tracking-tight text-brand-navy">
                Praxis
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-clay">
                Career Atlas
              </span>
            </div>
          </button>

          {/* Center: Desktop Workspace Tabs */}
          <div className="hidden lg:flex lg:justify-center">
            {renderNav("desktop")}
          </div>

          {/* Right: Theme Toggle + Primary CTA */}
          <div className="flex shrink-0 items-center gap-2.5">
            <ThemeToggle />
            <a
              href="https://praxis.birthdaymessaging.io"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-md bg-brand-orange px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-orange-hover sm:inline-flex"
            >
              <span>Choose Your Path</span>
              <ArrowUpRight size={14} weight="bold" />
            </a>
          </div>
        </div>

        {/* Mobile / Tablet Workspace Tabs */}
        <div className="flex justify-center border-t border-line-hairline bg-surface-tint/40 px-4 py-2 lg:hidden">
          {renderNav("mobile")}
        </div>
      </div>
    </motion.header>
  );
}