// /components/NavigationBar.tsx
import React from "react";
import Link from "next/link";
import {
  FiHome,
  FiInfo,
  FiTool,
  FiPhone,
} from "react-icons/fi";

type NavItem = {
  icon: React.ComponentType<{ size?: number }>;
  label: string;
  href: string;
};

export const NavigationBar: React.FC = () => {
  const navItems: NavItem[] = [
    { icon: FiHome, label: "Home", href: "/" },
    { icon: FiInfo, label: "About", href: "/about" },
    { icon: FiTool, label: "Services", href: "/services" },
    { icon: FiPhone, label: "Contact", href: "/contact" },
  ];

  return (
    <div
      className="fixed left-0 top-1/3 z-50 hidden md:flex flex-col w-12 overflow-visible"
      aria-label="Navigation menu"
    >
      {navItems.map(({ icon: Icon, label, href }, i) => (
        <div key={i} className="relative">
          <Link
            href={href}
            title={label}
            /* The Link is the hover region that expands right */
            className="
              group/item relative block
              h-12 w-12
              transition-[width] duration-250 ease-out
              hover:w-[248px] focus:w-[248px] focus:outline-none
            "
          >
            {/* ICON SQUARE (pinned to the left edge) */}
            <div
              className="
                absolute left-0 top-0 h-12 w-12
                grid place-items-center
                bg-[#0a4b88] text-white
                border-b border-white/10 last:border-b-0
                transition-colors duration-150
                group-hover/item:bg-[#0b3f73]
              "
            >
              <Icon size={22} />
            </div>

            {/* HOVER PAD — removes the tiny gap between icon and label */}
            <span
              className="
                absolute top-0 left-12 h-12 w-2
                block
              "
            />

            {/* SLIDE-OUT LABEL (stays open while hovered) */}
            <div
              className="
                absolute top-0 left-12 h-12
                flex items-center
                bg-white text-[#0a4b88]
                border border-white/60 shadow
                rounded-r-md
                px-4 min-w-[180px] max-w-[200px]
                overflow-hidden whitespace-nowrap

                /* smooth reveal */
                opacity-0 -translate-x-2
                transition-all duration-250 ease-out
                group-hover/item:opacity-100 group-hover/item:translate-x-0
                group-focus/item:opacity-100 group-focus/item:translate-x-0
              "
            >
              <span className="font-semibold text-sm">{label}</span>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
};