import type { InsightCardProps } from "@/types/landing";

export default function InsightCard({ icon, title, value, sub, color }: Omit<InsightCardProps, 'animClass'>) {
  return (
    <div
      className="
        relative overflow-hidden rounded-xl p-4 border border-white/[0.07]
        bg-white/3 transition-all duration-300 cursor-default group
        hover:bg-white/5 hover:border-white/12 hover:transform hover:scale-105
      "
      style={{ ["--card-color" as string]: color }}
    >
      <div className="top-line-green absolute top-0 left-0 right-0 h-px" />
      <div className="text-xl mb-2">{icon}</div>
      <div className="font-mono-custom text-[14px] text-neutral-300 tracking-[1.5px] uppercase mb-1">{title}</div>
      <div className="font-display text-xl font-extrabold text-white mb-1">{value}</div>
      <div className="font-mono-custom text-[14px] opacity-80" style={{ color }}>{sub}</div>
    </div>
  );
}
