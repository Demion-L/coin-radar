import { useState } from "react";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 right-0 z-50 flex items-center justify-between h-[60px] px-4 sm:px-6 lg:px-10
          transition-all duration-300 backdrop-blur-xl
          ${menuOpen ? "bg-[rgba(6,6,8,0.97)] border-b border-white/6" : "bg-transparent border-b border-transparent"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-xl">🐋</span>
          <span className="font-display font-extrabold text-sm tracking-wide">AI WHALE</span>
          <span className="hidden sm:inline font-mono-custom text-[10px] text-[#00ffb4] tracking-[2px] opacity-70">INTELLIGENCE</span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {["Features", "Analytics", "Docs"].map((item) => (
            <button key={item} className="font-mono-custom text-xs text-neutral-500 hover:text-white transition-colors tracking-wide">
              {item}
            </button>
          ))}
          <button className="bg-[#00ffb4] text-black font-mono-custom text-[11px] font-bold tracking-wide px-4 py-2 rounded-lg cursor-pointer hover:brightness-110 transition-all">
            LAUNCH APP
          </button>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="md:hidden flex flex-col gap-[5px] p-1 bg-transparent border-none cursor-pointer"
          aria-label="Toggle menu"
        >
          <span className={`ham-bar ${menuOpen ? "ham-open-1" : ""}`} />
          <span className={`ham-bar ${menuOpen ? "ham-open-2" : ""}`} />
          <span className={`ham-bar ${menuOpen ? "ham-open-3" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed top-[60px] left-0 right-0 z-40 bg-[rgba(6,6,8,0.98)] border-b border-white/8 backdrop-blur-xl flex flex-col gap-5 p-6">
          {["Features", "Analytics", "Docs"].map((item) => (
            <button
              key={item}
              onClick={() => setMenuOpen(false)}
              className="font-mono-custom text-sm text-neutral-400 bg-transparent border-none cursor-pointer text-left tracking-wide py-1"
            >
              {item}
            </button>
          ))}
          <button className="bg-[#00ffb4] text-black font-mono-custom text-xs font-bold tracking-wide py-3.5 rounded-xl cursor-pointer">
            LAUNCH APP
          </button>
        </div>
      )}
    </>
  );
}
