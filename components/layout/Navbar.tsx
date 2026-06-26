"use client";

import site from "@/constants/site";

const links = [
  "About",
  "Experience",
  "Projects",
  "Gallery",
  "Contact",
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 backdrop-blur-xl bg-black/30">
      <div className="mx-auto flex h-20 w-[92%] max-w-7xl items-center justify-between">

        <div className="font-bold text-xl tracking-wider">
          {site.shortName}
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-gray-400 transition hover:text-white"
            >
              {link}
            </a>
          ))}
        </nav>

        <button className="rounded-full border border-white/20 px-5 py-2 text-sm transition hover:bg-white hover:text-black">
          Resume
        </button>

      </div>
    </header>
  );
}