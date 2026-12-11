"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { label: "Home", href: "/", icon: "⌂" },
  { label: "Buy", href: "/buy", icon: "↓" },
  { label: "My Team", href: "/my-team", icon: "◎" },
  { label: "Sell", href: "/sell", icon: "↑" },
  { label: "Mine", href: "/mine", icon: "●" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 border-t border-[#2c2a35] bg-[#18171c]/95 backdrop-blur">
      <div className="mx-auto max-w-md md:max-w-3xl grid grid-cols-5 px-2 py-1.5">
        {TABS.map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center justify-center rounded-xl py-1.5 text-xs font-semibold transition ${
                active
                  ? "bg-[#e5b24c] text-[#141216]"
                  : "text-[#9d98aa] hover:text-[#f5f2eb]"
              }`}
            >
              <span className="text-sm leading-none mb-1">{tab.icon}</span>
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}