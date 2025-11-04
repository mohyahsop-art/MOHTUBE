"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  {
    name: "الصفحة الرئيسية",
    href: "/",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        x="0px"
        y="0px"
        className="invert brightness-0"
        width="24"
        height="24"
        viewBox="0 0 50 50"
      >
        <path d="M 25 1.0507812 C 24.7825 1.0507812 24.565859 1.1197656 24.380859 1.2597656 L 1.3808594 19.210938 C 0.95085938 19.550938 0.8709375 20.179141 1.2109375 20.619141 C 1.5509375 21.049141 2.1791406 21.129062 2.6191406 20.789062 L 4 19.710938 L 4 46 C 4 46.55 4.45 47 5 47 L 19 47 L 19 29 L 31 29 L 31 47 L 45 47 C 45.55 47 46 46.55 46 46 L 46 19.710938 L 47.380859 20.789062 C 47.570859 20.929063 47.78 21 48 21 C 48.3 21 48.589063 20.869141 48.789062 20.619141 C 49.129063 20.179141 49.049141 19.550938 48.619141 19.210938 L 25.619141 1.2597656 C 25.434141 1.1197656 25.2175 1.0507812 25 1.0507812 z M 35 5 L 35 6.0507812 L 41 10.730469 L 41 5 L 35 5 z"></path>
      </svg>
    ),
  },
  {
    name: "الشورتس",
    href: "/shorts",
    icon: (
      <img
        width="24"
        height="24"
        className="invert brightness-0"
        src="https://img.icons8.com/material-rounded/24/youtube-shorts.png"
        alt="youtube-shorts"
      />
    ),
  },
  {
    name: "الاشتراكات",
    href: "/subscriptions",
    icon: (
      <img
        width="24"
        height="24"
        src="https://img.icons8.com/ios-filled/50/video-playlist.png"
        alt="video-playlist"
        className="invert brightness-0"
      />
    ),
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href) => {
    if (!pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile menu button (top-left) */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="p-2 rounded-md bg-black/95 shadow-md ring-1 ring-slate-800 focus:outline-none"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-white"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M2 4.5h16v1H2v-1zm0 5h16v1H2v-1zm0 5h16v1H2v-1z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-full transform transition-transform duration-200 md:static md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } w-64 md:w-auto`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`flex h-full flex-col bg-black text-white border-r border-slate-800 shadow-xl ${
            collapsed ? "md:w-20" : "md:w-64"
          } w-64`}
        >
          <div className="flex items-center justify-between px-4 py-4 border-b border-slate-900">
            <div className="flex items-center gap-3">
              <div >
                <img
                  width="24"
                  height="24"
                  src="https://img.icons8.com/external-tal-revivo-color-tal-revivo/24/external-youtube-is-an-american-video-sharing-and-now-googles-subsidiaries-logo-color-tal-revivo.png"
                  alt="external-youtube-is-an-american-video-sharing-and-now-googles-subsidiaries-logo-color-tal-revivo"
                />
              </div>
              {!collapsed && (
                <span className="font-semibold text-lg">Youtube</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setCollapsed((s) => !s)}
                title="Collapse sidebar"
                className="p-1 rounded-md hover:bg-slate-800 focus:outline-none"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`w-5 h-5 transform ${
                    collapsed ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 9l6 6 6-6"
                  />
                </svg>
              </button>

              <button
                onClick={() => setMobileOpen(false)}
                className="md:hidden p-1 rounded-md hover:bg-slate-800 focus:outline-none"
                aria-label="Close menu"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto py-4 px-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center gap-3 px-3 py-2 rounded-md transition-colors mx-2 my-1 ${
                  isActive(item.href)
                    ? "bg-slate-800 text-white"
                    : "text-gray-200 hover:bg-slate-700"
                }`}
              >
                <span
                  className={`flex-none text-gray-300 ${
                    isActive(item.href) ? "text-white" : ""
                  }`}
                >
                  {item.icon}
                </span>
                <span
                  className={`${collapsed ? "hidden md:inline" : ""} truncate`}
                >
                  {item.name}
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 md:hidden"
          aria-hidden="true"
        />
      )}
    </>
  );
}
