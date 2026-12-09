"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface SponsorshipOption {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  tiers: { label: string; amount: string }[];
  purpose: string;
  ctaText: string;
  href: string;
  flyerSrc: string;
  flyerAlt: string;
}

const SPONSORSHIP_OPTIONS: SponsorshipOption[] = [
  {
    id: "commercial-kitchen",
    badge: "Capital Project",
    title: "Commercial Kitchen Project",
    subtitle:
      "Sponsor One Square Foot (and in multiples) to serve Nithya Anna Dhanam, Maha Prasadam & Priti Bhoj.",
    tiers: [{ label: "Per Sq. Ft.", amount: "$501" }],
    purpose: "Commercial Kitchen Project",
    ctaText: "Sponsor Kitchen Sq. Ft.",
    href: "/donations#payment-options",
    flyerSrc: "/images/donations/kitchen/commercial_kitchen_project.webp",
    flyerAlt:
      "VVGC Commercial Kitchen Project Sponsorship Flyer - $501 per sq. ft.",
  },
  {
    id: "nithya-anna-dhanam",
    badge: "Daily Seva",
    title: "Nithya Anna Dhanam",
    subtitle:
      "Serve devotees through the gift of food — sponsor Maha Prasadam & Priti Bhoj with your family.",
    tiers: [
      { label: "Weekdays", amount: "$501" },
      { label: "Weekends", amount: "$1,001" },
    ],
    purpose: "Nithya Anna Dhanam",
    ctaText: "Sponsor Anna Dhanam",
    href: "/donations#payment-options",
    flyerSrc: "/images/donations/kitchen/nithya_anna_dhanam.webp",
    flyerAlt:
      "VVGC Nithya Anna Dhanam Sponsorship Flyer - Weekdays $501, Weekends $1,001",
  },
];

export default function DonationsSection() {
  const [selectedFlyer, setSelectedFlyer] = useState<SponsorshipOption | null>(
    null
  );
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedFlyer) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedFlyer]);

  return (
    <section
      aria-labelledby="donations-heading"
      className="bg-[#FAF5E8] px-4 py-10 text-[#1F241E] sm:px-6 lg:px-8 lg:py-14"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7A1C1C]">
            Sri Vallabha Maha Ganapathi Temple • VVGC
          </p>
          <h2
            id="donations-heading"
            className="mt-2 font-serif text-2xl font-bold tracking-tight text-[#124524] sm:text-3xl"
          >
            Support Sacred Seva &amp; Temple Growth
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#3D423B] sm:text-base">
            Select a sponsorship below to donate online via PayBee, or click a
            flyer to view full details.
          </p>
        </div>

        {/* Donation Cards */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {SPONSORSHIP_OPTIONS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-xl border border-[#D4AF37]/60 bg-white p-5 shadow-sm sm:p-6"
            >
              {/* Top: Details & CTA */}
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <span className="inline-block rounded-full bg-[#124524]/10 px-3 py-1 text-xs font-semibold text-[#124524]">
                    {item.badge}
                  </span>

                  <h3 className="mt-3 font-serif text-xl font-bold text-[#7A1C1C]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#3D423B]">
                    {item.subtitle}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    {item.tiers.map((tier) => (
                      <div
                        key={tier.label}
                        className="min-w-27.5 flex-1 rounded-lg border border-[#124524]/20 bg-[#F6F8F5] px-3.5 py-2.5"
                      >
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#3D423B]">
                          {tier.label}
                        </span>
                        <span className="mt-0.5 block text-xl font-bold text-[#124524]">
                          {tier.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <p className="mb-3 text-xs text-stone-600">
                    Purpose:{" "}
                    <span className="font-semibold text-stone-900">
                      {item.purpose}
                    </span>{" "}
                    • EIN: <span className="font-medium">61-1449457</span>
                  </p>

                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#7A1C1C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5E1414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C1C]"
                  >
                    {item.ctaText}
                  </a>
                </div>
              </div>

              {/* Bottom: Click-to-Expand Flyer */}
              <figure className="mt-6 border-t border-stone-200 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedFlyer(item)}
                  aria-label={`Expand ${item.title} flyer`}
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg border border-[#D4AF37]/40 bg-[#FAF5E8] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124524]"
                >
                  <Image
                    src={item.flyerSrc}
                    alt={item.flyerAlt}
                    width={800}
                    height={1150}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-auto w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                  />
                  <span className="absolute right-3 bottom-3 rounded-md bg-black/75 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
                    Click to expand
                  </span>
                </button>
                <figcaption className="mt-2 text-center text-xs text-stone-500">
                  Official {item.title} flyer
                </figcaption>
              </figure>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedFlyer(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setSelectedFlyer(null);
          }
        }}
        aria-label={
          selectedFlyer ? `${selectedFlyer.title} full flyer` : "Flyer preview"
        }
        className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-xl border border-[#D4AF37]/60 bg-white p-0 shadow-2xl backdrop:bg-black/75"
      >
        {selectedFlyer && (
          <div className="flex max-h-[92dvh] flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-stone-200 bg-[#FAF5E8] px-4 py-3">
              <div>
                <h3 className="font-serif text-base font-bold text-[#7A1C1C] sm:text-lg">
                  {selectedFlyer.title}
                </h3>
                <p className="text-xs text-stone-600">
                  Purpose: {selectedFlyer.purpose} • EIN: 61-1449457
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFlyer(null)}
                aria-label="Close flyer preview"
                className="inline-flex min-h-9px] items-center justify-center rounded-lg border border-stone-300 bg-white px-3 text-sm font-semibold text-stone-700 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C1C]"
              >
                Close
              </button>
            </div>

            {/* Scrollable Full Flyer Image */}
            <div className="overflow-y-auto bg-[#FAF5E8]/50 p-3 sm:p-4">
              <Image
                src={selectedFlyer.flyerSrc}
                alt={selectedFlyer.flyerAlt}
                width={1000}
                height={1438}
                sizes="(max-width: 768px) 95vw, 672px"
                className="mx-auto h-auto w-full rounded-md object-contain"
              />
            </div>

            {/* Modal Footer CTA */}
            <div className="border-t border-stone-200 bg-white px-4 py-3">
              <a
                href={selectedFlyer.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#7A1C1C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5E1414]"
              >
                {selectedFlyer.ctaText}
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}