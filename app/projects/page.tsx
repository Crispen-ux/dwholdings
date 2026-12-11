import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Boxes } from "lucide-react";
import { projects } from "@/data/projects";
import { photoUrl } from "@/lib/photos";
import { RevealOnScroll } from "@/components/marketing/RevealOnScroll";

export const metadata: Metadata = {
  title: "Projects — DWH",
  description: "Selected electrical and lighting supply projects delivered by Diverse Works Holdings across South Africa.",
};

const typeLabels: Record<string, string> = {
  commercial: "Commercial",
  industrial: "Industrial",
  retail: "Retail",
  infrastructure: "Infrastructure",
};

export default function ProjectsPage() {
  return (
    <main>
      <header className="border-b border-border py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-3.5 text-xs font-semibold uppercase tracking-[2px] text-accent">Projects</div>
          <h1 className="max-w-[720px] font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-tight">
            Supply delivered at scale.
          </h1>
          <p className="mt-5 max-w-[560px] text-base leading-relaxed text-text-dim">
            A selection of projects where Diverse Works Holdings supplied the electrical, lighting and component
            schedule — from distribution and protection through to consumables — under one supply model.
          </p>
        </div>
      </header>

      <section className="py-4">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {projects.map((p, idx) => (
              <RevealOnScroll key={p.id} delay={idx * 0.05} className="flex flex-col rounded border border-border bg-surface overflow-hidden">
                <div className="relative flex h-44 items-end border-b border-border bg-surface2 p-5">
                  <Image
                    src={p.image ?? photoUrl(p.id, 800, 440)}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/10 to-transparent" />
                  <span className="relative rounded border border-accent/40 bg-accent-dim px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent">
                    {typeLabels[p.type]}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-lg font-semibold">{p.name}</h2>
                  <div className="mt-2 flex items-center gap-4 text-[13px] text-text-dim">
                    <span className="flex items-center gap-1.5">
                      <Boxes size={14} /> {p.guestCount.toLocaleString()} units
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} /> {p.region}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.infrastructure.map((i) => (
                      <span key={i} className="rounded border border-border px-2.5 py-1 text-[11.5px] text-text-dim">
                        {i}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 text-[13.5px] leading-relaxed text-text-dim">{p.outcome}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <div className="mt-7 border-t border-border pt-5 text-[11px] leading-relaxed text-text-dim">
            <span className="font-semibold uppercase tracking-wide">Photo credits: </span>
            office — “New office” by{" "}
            <a href="https://commons.wikimedia.org/wiki/File:New_office.jpg" target="_blank" rel="noopener noreferrer" className="underline hover:text-text">
              Phil Whitehouse
            </a>{" "}
            (CC BY 2.0) · warehouse — “Modern warehouse with pallet rack storage system” by{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Modern_warehouse_with_pallet_rack_storage_system.jpg" target="_blank" rel="noopener noreferrer" className="underline hover:text-text">
              Axisadman
            </a>{" "}
            (CC BY-SA 3.0) · retail — “Vegetable oils aisle, Meny Supermarket Bergen” by{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Vegetable_oils_etc._aisle_in_Meny_Supermarket_in_Bergen_Storsenter_Shopping_Mall,_Bergen,_Norway_2017-10-23_a.jpg" target="_blank" rel="noopener noreferrer" className="underline hover:text-text">
              Wolfmann
            </a>{" "}
            (CC BY-SA 4.0) · lighting — “Lille floodlight” by{" "}
            <a href="https://commons.wikimedia.org/wiki/File:2007_10_05_06_38Lille.jpg" target="_blank" rel="noopener noreferrer" className="underline hover:text-text">
              Lamiot
            </a>{" "}
            (CC BY 3.0) — via Wikimedia Commons.
          </div>
        </div>
      </section>

      <section className="mt-16 border-t border-border py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded border border-border bg-surface p-9 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold">Planning something similar?</h2>
              <p className="mt-2 max-w-[480px] text-[14px] text-text-dim">
                Build your component schedule and get an indicative supply estimate in minutes.
              </p>
            </div>
            <Link href="/event-builder" className="btn btn-primary px-6 py-3.5 text-sm">
              Plan Your Project
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
