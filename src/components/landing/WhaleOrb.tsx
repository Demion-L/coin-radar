export default function WhaleOrb({ size }: { size: number }) {
  const orbitR = size * 0.39;
  const rippleClasses = ["animate-ripple", "animate-ripple-2", "animate-ripple-3"];
  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      {/* Ripple rings */}
      {[1, 2, 3].map((i, index) => (
        <div
          key={i}
          className={`absolute rounded-full border border-[rgba(0,255,180,0.08)] ${rippleClasses[index]}`}
          style={{ inset: i * size * 0.047 }}
        />
      ))}
      {/* Rotating orbit ring */}
      <div
        className="absolute rounded-full border border-dashed border-[rgba(0,255,180,0.3)] animate-rotate-slow"
        style={{ inset: size * 0.053 }}
      >
        {[0, 72, 144, 216, 288].map((deg, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-[#00ffb4] opacity-70"
            style={{
              top: "50%", left: "50%",
              transformOrigin: "0 0",
              transform: `rotate(${deg}deg) translateX(${orbitR}px) translateY(-4px)`,
              boxShadow: "0 0 8px #00ffb4",
            }}
          />
        ))}
      </div>
      {/* Core glow */}
      <div
        className="absolute rounded-full bg-orb-glow animate-pulse-glow"
        style={{ inset: size * 0.16 }}
      />
      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center animate-float">
        <span style={{ fontSize: size * 0.19, filter: "drop-shadow(0 0 20px rgba(0,255,180,0.5))" }}>🐋</span>
        <span className="font-mono-custom text-[11px] text-[#00ffb4] mt-2 tracking-[3px]">ANALYZING</span>
        <div className="flex gap-1 mt-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-[#00ffb4] blink-dot-1" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#00ffb4] blink-dot-2" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#00ffb4] blink-dot-3" />
        </div>
      </div>
    </div>
  );
}
