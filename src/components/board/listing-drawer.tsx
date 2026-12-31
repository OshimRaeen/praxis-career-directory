"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Buildings,
  ChartPieSlice,
  Clock,
  MapPin,
  Path,
  WarningCircle,
  X,
} from "@phosphor-icons/react";
import type { JobListing, RoleProfile } from "@/types/career";
import { formatEquityRange, formatSalaryRange } from "@/lib/format";

interface ListingDrawerProps {
  listing: JobListing | null;
  roleProfile: RoleProfile | null;
  onClose: () => void;
  onStartRoadmap: (roleCategory: string) => void;
}

export function ListingDrawer({
  listing,
  roleProfile,
  onClose,
  onStartRoadmap,
}: ListingDrawerProps) {
  useEffect(() => {
    if (!listing) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [listing, onClose]);

  return (
    <AnimatePresence>
      {listing && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-navy/35 backdrop-blur-[2px]"
          />

          {/* Slide-over panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={listing.title}
            initial={{ opacity: 0.6, clipPath: "inset(0 0 0 100%)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0 0%)" }}
            exit={{ opacity: 0.4, clipPath: "inset(0 0 0 100%)" }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-surface-paper shadow-2xl ring-1 ring-line-hairline"
          >
            {/* Sticky Header */}
            <div className="flex items-start justify-between gap-4 border-b border-line-hairline px-6 py-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-clay">
                    {listing.jobFamily} · {listing.roleCategory}
                  </span>
                  <span className="font-mono text-xs text-ink-subtle">
                    {listing.id}
                  </span>
                </div>
                <h2 className="mt-1 text-xl font-bold tracking-tight text-brand-navy sm:text-2xl">
                  {listing.title}
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
                  <span className="inline-flex items-center gap-1 font-semibold text-ink-primary">
                    <Buildings size={14} weight="duotone" />
                    {listing.company}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={14} weight="regular" />
                    {listing.location}
                  </span>
                  <span className="rounded bg-surface-tint px-2 py-0.5 font-medium text-brand-navy ring-1 ring-line-hairline">
                    {listing.workMode}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close listing details"
                className="shrink-0 rounded-md border border-line-hairline p-2 text-ink-muted transition-colors hover:border-brand-navy hover:text-brand-navy"
              >
                <X size={18} weight="bold" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              {/* Key Specs Grid */}
              <section className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-line-hairline bg-surface-tint p-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Compensation
                  </p>
                  <p className="tabular-nums-strict mt-1.5 font-mono text-lg font-bold text-brand-navy">
                    {listing.compensation.annualMin !== null
                      ? `${formatSalaryRange(
                          listing.compensation.annualMin,
                          listing.compensation.annualMax,
                          listing.compensation.currency
                        )} / yr`
                      : listing.compensation.rawMin !== null
                        ? `${formatSalaryRange(
                            listing.compensation.rawMin,
                            listing.compensation.rawMax,
                            listing.compensation.currency
                          )} (unverified)`
                        : "Not disclosed"}
                  </p>
                  {listing.equity.disclosed && (
                    <p className="tabular-nums-strict mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-brand-cerulean">
                      <ChartPieSlice size={14} weight="duotone" />
                      {formatEquityRange(
                        listing.equity.minPercent,
                        listing.equity.maxPercent
                      )}{" "}
                      startup equity
                    </p>
                  )}
                </div>

                <div className="rounded-lg border border-line-hairline bg-surface-tint p-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Role Snapshot
                  </p>
                  <dl className="mt-2 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-1.5 text-ink-muted">
                        <Briefcase size={13} weight="duotone" />
                        Employment
                      </dt>
                      <dd className="font-semibold text-brand-navy">
                        {listing.employmentType}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-1.5 text-ink-muted">
                        <Clock size={13} weight="duotone" />
                        Experience
                      </dt>
                      <dd className="font-mono font-semibold text-brand-navy">
                        {listing.experienceYears !== null
                          ? listing.experienceYears === 0
                            ? "0+ yrs (Entry)"
                            : `${listing.experienceYears}+ yrs`
                          : "Not specified"}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-ink-muted">Market</dt>
                      <dd className="font-semibold text-brand-navy">
                        {listing.region} ({listing.country})
                      </dd>
                    </div>
                  </dl>
                </div>
              </section>

              {/* Data Quality Note (if any) */}
              {listing.notes && (
                <div className="flex items-start gap-2.5 rounded-lg border border-brand-clay/25 bg-surface-warm px-4 py-3 text-xs text-brand-clay">
                  <WarningCircle
                    size={16}
                    weight="duotone"
                    className="mt-0.5 shrink-0"
                  />
                  <span>{listing.notes}</span>
                </div>
              )}

              {/* Skills Named in This Opening */}
              {listing.skills.length > 0 && (
                <section>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Key Stack &amp; Skills Mentioned
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {listing.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-brand-navy px-2.5 py-1 font-mono text-xs font-medium text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {/* Enriched Role Scope from Career Atlas */}
              {roleProfile && (
                <>
                  <section className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        What This Role Typically Involves
                      </h3>
                      <span className="rounded bg-surface-tint px-2 py-0.5 text-xs text-ink-muted ring-1 ring-line-hairline">
                        Praxis role guide
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-sm text-ink-primary">
                      {roleProfile.guidance.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                          <span className="capitalize">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Core Skills Employers Expect
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {roleProfile.guidance.coreSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-line-hairline bg-surface-paper px-2.5 py-1 text-xs font-medium text-brand-navy"
                        >
                          {skill.replace(/\.$/, "")}
                        </span>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Career Progression From Here
                    </h3>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      {roleProfile.guidance.nextRoles.map((nextRole) => (
                        <span
                          key={nextRole}
                          className="inline-flex items-center gap-1.5 rounded-md border border-line-hairline bg-surface-tint px-3 py-1.5 text-xs font-semibold text-brand-navy"
                        >
                          <ArrowRight
                            size={13}
                            weight="bold"
                            className="text-brand-orange"
                          />
                          {nextRole}
                        </span>
                      ))}
                    </div>
                  </section>
                </>
              )}

              {/* On-Site Praxis Conversion Card */}
              <section className="rounded-xl border border-brand-navy bg-brand-navy p-5 text-white">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#38bdf8]">
                  Prepare for Roles Like This on Praxis
                </p>
                <p className="mt-2 text-xs leading-relaxed text-white/85">
                  Build production projects, get 1-on-1 mentor feedback, and
                  qualify for roles in{" "}
                  <strong className="text-white">{listing.roleCategory}</strong>{" "}
                  through the Praxis Apprenticeship &amp; Mentorship track.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href="https://praxis.birthdaymessaging.io"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-brand-orange px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-orange-hover"
                  >
                    <span>Explore Praxis Program</span>
                    <ArrowUpRight size={14} weight="bold" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onStartRoadmap(listing.roleCategory);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <Path size={14} weight="bold" />
                    <span>Build AI Roadmap</span>
                  </button>
                </div>
              </section>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-line-hairline bg-surface-tint px-6 py-3.5 text-xs text-ink-muted">
              <span>Market benchmark snapshot · {listing.dateCollected}</span>
              <button
                type="button"
                onClick={onClose}
                className="font-semibold text-brand-navy hover:text-brand-orange"
              >
                Back to Job Board
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}