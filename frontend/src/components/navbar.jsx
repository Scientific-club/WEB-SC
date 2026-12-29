import { useState } from "react";

const navItems = [
  { label: "Beranda", href: "#home", icon: <path d="M3.5 11.2 12 4l8.5 7.2M6 9.6V20h12V9.6M10 20v-5h4v5" /> },
  { label: "Tentang", href: "#sejarah", icon: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></> },
  { label: "Pengurus", href: "#pengurus", icon: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1" /></> },
  { label: "Prestasi", href: "#prestasi", icon: <path d="M8 21h8M12 17v4M7 4h10v7a5 5 0 0 1-10 0V4ZM7 7H4v2a4 4 0 0 0 4 4M17 7h3v2a4 4 0 0 1-4 4" /> },
  { label: "Kegiatan", href: "#gallery", icon: <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8" /> },
  { label: "Join Us", href: "#join-us", icon: <><circle cx="12" cy="8" r="4" /><path d="M5 21a7 7 0 0 1 14 0M19 8v6M16 11h6" /></> },
];

function Navbar() {
  const [active, setActive] = useState(0);

  const itemClass = (isActive) =>
    `flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-full py-1.5 text-[9px] font-semibold text-sc-violet transition-colors sm:text-xs ${
      isActive ? "bg-purple-100" : "hover:bg-purple-50"
    }`;

  const iconClass = "h-[18px] w-[18px] fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]";

  return (
  <header className="fixed inset-x-0 top-3 z-50 px-2 sm:px-4">
    <div className="mx-auto flex max-w-3xl items-center gap-2">
      {/* Logo SC di kiri */}
      <a
        href="#home"
        onClick={() => setActive(0)}
        aria-label="Scientific Club"
        className="flex h-12 w-14 shrink-0 items-center justify-center"
      >
        <img
          src="/kegiatan/logo-sc.png"
          alt="Scientific Club"
          className="h-11 w-full object-contain"
        />
      </a>

      <nav
        aria-label="Navigasi utama"
        className="flex min-w-0 flex-1 items-center rounded-full border border-purple-100 bg-white/95 p-1 shadow-lg backdrop-blur"
      >
        {navItems.map((item, index) => (
          <a
            key={item.label}
            href={item.href}
            className={itemClass(active === index)}
            aria-current={active === index ? "page" : undefined}
            onClick={() => setActive(index)}
          >
            <svg viewBox="0 0 24 24" className={iconClass}>
              {item.icon}
            </svg>
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  </header>
);
}

export default Navbar;