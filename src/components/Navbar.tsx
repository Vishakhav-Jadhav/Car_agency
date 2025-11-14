// /components/Header.tsx
import React from "react";
import Image from "next/image";

const LOGO_SRC = "/am-pm-car-rentals-logo-300w.webp";

export const Header: React.FC = () => {
  const nav = [
    { label: "HOME", href: "/" },
    { label: "AUTO RENTALS", href: "/AutoRentals", active: true },
    { label: "REVIEWS", href: "#" },
    { label: "ABOUT", href: "#", caret: true },
    { label: "CONTACT", href: "#", caret: true },
  ];

  return (
    <header className="w-full">
      {/* Top strip (white background) */}
      <div className="bg-white">
        <div className="mx-auto max-w-[1280px] px-6 pt-6 pb-4">
          <div className="grid grid-cols-3 items-center">
            {/* Left: rating + reviews link + serving text */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-[34px] font-semibold text-[#f1b51c] leading-none">4.7</span>
                <span className="text-[28px] leading-none text-[#f1b51c]">★★★★★</span>
                <a
                  href="#"
                  className="ml-2 text-[18px] underline underline-offset-2 text-[#3b424a] hover:text-[#1f2328]"
                >
                  (593 Ratings & Reviews)
                </a>
              </div>
              <span className="mt-2 text-[22px] font-semibold text-[#3b424a]">
                Serving LAX Airport
              </span>
            </div>

            {/* Center: logo + tagline */}
            <div className="flex flex-col items-center">
              <Image
                src={LOGO_SRC}
                alt="AMPM Car Rentals"
                width={260}
                height={80}
                className="h-[68px] w-auto"
                priority
              />
              <p className="mt-1 italic text-[18px] text-[#3b424a]">We will get you there!</p>
            </div>

            {/* Right: CTA + phone */}
            <div className="flex flex-col items-end gap-3">
              <button
                className="bg-[#b7171b] hover:bg-[#a01518] text-white font-bold px-6 py-3 rounded-none shadow-sm"
                type="button"
              >
                Book Car Reservation
              </button>
              <span className="text-[24px] font-semibold text-[#3b424a]">(310) 919-0798</span>
            </div>
          </div>
        </div>
      </div>

      {/* Red navigation bar */}
      <nav className="w-full bg-[#b7171b]">
        <div className="mx-auto max-w-[1280px] px-6">
          <ul className="flex items-center justify-center gap-10">
            {nav.map((item) => (
              <li key={item.label} className="relative">
                <a
                  href={item.href}
                  className="flex items-center gap-2 py-4 text-[18px] font-semibold tracking-wide uppercase text-white"
                >
                  {item.label}
                  {item.caret && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-4 w-4 fill-white opacity-90"
                    >
                      <path d="M7 9l5 5 5-5H7z" />
                    </svg>
                  )}
                </a>
                {item.active && (
                  <span className="absolute left-1/2 top-full -mt-[2px] h-[3px] w-12 -translate-x-1/2 bg-white"></span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
};
