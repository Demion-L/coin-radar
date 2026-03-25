import { useState } from "react";
import { STATS } from "@/data/landingData";
import WhaleOrb from "./WhaleOrb";

export default function HeroSection() {
  const [inputVal, setInputVal] = useState("");

  return (
    <section className="relative z-10 max-w-[1200px] mx-auto mb-10 px-4 sm:px-6 lg:px-10 pt-14 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-[60px] items-center">

        {/* Text column */}
        <div className="animate-fade-up md:order-last order-last text-center md:text-left">
          {/* Live badge */}
          <div className="inline-flex items-center gap-2 bg-[rgba(0,255,180,0.08)] border border-[rgba(0,255,180,0.2)] rounded-full px-3.5 py-1.5 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-[#00ffb4] animate-blink" />
            <span className="font-mono-custom text-[10px] text-[#00ffb4] tracking-[2px]">LIVE ON SOLANA</span>
          </div>

          <h1 className="text-[34px] sm:text-[44px] lg:text-[clamp(40px,5vw,64px)] font-black leading-[1.05] tracking-[-1px] mb-5">
            See Beyond<br />
            <span className="animate-shimmer">The Data</span>
          </h1>

          <p className="font-mono-custom text-lg text-neutral-300 leading-loose mb-6 max-w-[460px] mx-auto md:mx-0">
            AI-powered on-chain analytics for Solana. Not just metrics —{" "}
            <span className="text-white">actionable intelligence</span> on whale behavior, risk exposure, and market dynamics.
          </p>

          {/* Input row */}
          <div className="flex flex-wrap gap-2.5 items-center justify-center md:justify-start mb-9">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Enter token address..."
              className="whale-input flex-1 min-w-[180px] max-w-[280px] bg-white/8 border border-white/10 rounded-xl px-3.5 py-3 text-white font-mono-custom text-xs transition-colors cursor-hover"
            />
            <button className="bg-linear-to-br from-[#00ffb4] to-[#00c8a0] text-black font-mono-custom text-xs font-bold tracking-wide px-5 py-3 rounded-xl whitespace-nowrap cursor-pointer hover:brightness-110 transition-all">
              ANALYZE 🐋
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-7 justify-center md:justify-start">
            {STATS.map(([val, label]) => (
              <div key={label}>
                <div className="font-display mb-1 text-3xl font-extrabold text-white">{val}</div>
                <div className="font-mono-custom text-[14px] text-neutral-300 tracking-wide ">{label}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Orb column */}
        <div className="animate-fade-up-delay order-first md:order-last">
          <WhaleOrb size={
            typeof window !== "undefined"
              ? window.innerWidth <= 480 ? 220
              : window.innerWidth <= 900 ? 270
              : 340
              : 340
          } />
        </div>
      </div>
    </section>
  );
}
