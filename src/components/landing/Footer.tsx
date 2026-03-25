export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/6 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
        <div className="flex items-center gap-2">
          <span>🐋</span>
          <span className="font-mono-custom text-[10px] text-neutral-200 tracking-[2px]">AI WHALE INTELLIGENCE © 2025</span>
        </div>
        <span className="font-mono-custom text-[10px] text-neutral-200 tracking-wide">BUILT ON SOLANA</span>
      </div>
    </footer>
  );
}
