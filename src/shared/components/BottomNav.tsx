"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useJobStore } from "../../features/jobs/store/useJobStore";

const tabs = [
  {
    href: "/",
    label: "Home",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M4 11.5L12 5l8 6.5v7a1.5 1.5 0 0 1-1.5 1.5h-4.5a1 1 0 0 1-1-1v-4.5h-2V19a1 1 0 0 1-1 1H5.5A1.5 1.5 0 0 1 4 18.5v-7Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    href: "/contacts",
    label: "Contacts",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M7.5 13.5a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm9 1a3.5 3.5 0 1 0-3.2-5 4.7 4.7 0 0 1 0 6 3.5 3.5 0 0 0 3.2-1Zm-9 2.5c-3.2 0-5.5 1.6-5.5 3.5V22h11v-1.5c0-1.9-2.3-3.5-5.5-3.5Zm8.5.7c-1 0-1.9.2-2.6.6 1.2.7 2.1 1.8 2.1 3.2V22H22v-1.3c0-1.7-2.3-3-5.5-3Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    href: "/profile",
    label: "Profile",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4.4 0-8 2.2-8 4.8V22h16v-3.2C20 16.2 16.4 14 12 14Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

export function BottomNav() {
  const pathname = usePathname();
  const { isAuthenticated } = useJobStore();

  if (!isAuthenticated || pathname.startsWith("/auth")) {
    return null;
  }

  return (
    <nav className="fixed inset-x-0 bottom-4 z-50 flex justify-center">
      <div className="flex w-[min(92vw,440px)] items-center justify-between rounded-3xl border border-black/5 bg-white/95 px-4 py-3 shadow-[0_12px_36px_rgba(10,10,10,0.2)] backdrop-blur">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex min-w-[80px] flex-col items-center gap-1 rounded-2xl px-3 py-2 text-xs font-semibold transition ${
                isActive
                  ? "bg-neutral-900 text-white shadow-sm"
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              <span className="h-5 w-5">{tab.icon}</span>
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
