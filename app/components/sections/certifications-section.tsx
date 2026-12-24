"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";
import { Flower } from "@/app/components/ui/blob";
import { Panel } from "@/app/components/ui/panel";
import { SectionHeader } from "@/app/components/ui/section-header";
import { SectionReveal } from "@/app/components/ui/section-reveal";
import { CERTIFICATIONS } from "@/app/data/portfolio";

const BADGE_FILLS = ["#d9cef7", "#eaf7a6", "#a8e4db", "#ffd2b3"] as const;

export function CertificationsSection() {
  return (
    <Panel
      id="certifications"
      tone="blush"
      labelledBy="certifications-title"
      decor={
        <Flower lobes={7} depth={0.28} fill="#f9a8c9" className="pointer-events-none absolute -right-20 -top-16 h-64 w-64 rotate-12 opacity-70" />
      }
    >
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <SectionHeader
          id="certifications-title"
          icon={Award}
          label="Certifications"
          large
          title={
            <>
              Always{" "}
              <span className="marker" style={{ ["--marker" as string]: "#eaf7a6" }}>
                leveling up
              </span>
            </>
          }
          description="Formal training to match how I already work with AI tools every day. Google AI Studio is complete; Claude is in progress."
        />

        <ul className="grid gap-5 sm:grid-cols-2">
          {CERTIFICATIONS.map((cert, index) => {
            const done = cert.status === "Completed";
            return (
              <li key={cert.name}>
                <SectionReveal delay={index * 0.08} className="h-full">
                  <motion.article
                    whileHover={{ y: -6, rotate: index % 2 === 0 ? -1 : 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex h-full flex-col rounded-[1.75rem] border-2 border-ink bg-white p-6 shadow-[5px_5px_0_#1a1033]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="relative grid h-16 w-16 place-items-center" aria-hidden>
                        <Flower
                          lobes={8}
                          depth={0.22}
                          fill={BADGE_FILLS[index % BADGE_FILLS.length]}
                          stroke="#1a1033"
                          className="absolute inset-0 h-full w-full"
                        />
                        {done ? <BadgeCheck className="relative h-6 w-6 text-ink" /> : <Award className="relative h-6 w-6 text-ink" />}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1 text-[11px] font-extrabold ${
                          done ? "bg-aqua text-ink" : "bg-zest text-ink"
                        }`}
                      >
                        {done ? null : (
                          <span className="relative flex h-1.5 w-1.5" aria-hidden>
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-60" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-forest" />
                          </span>
                        )}
                        {done && cert.date ? `Completed · ${cert.date}` : cert.status}
                      </span>
                    </div>

                    <h3 className="font-display mt-5 text-2xl leading-tight text-ink">{cert.name}</h3>
                    <p className="mt-1 text-sm font-bold text-grape">{cert.issuer}</p>
                    <p className="mt-3 flex-1 text-sm font-medium leading-relaxed text-ink-muted">{cert.focus}</p>
                  </motion.article>
                </SectionReveal>
              </li>
            );
          })}
        </ul>
      </div>
    </Panel>
  );
}
