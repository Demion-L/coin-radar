import { TICKER_ITEMS } from "@/data/landingData";

export default function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="bg-ticker-strip overflow-hidden py-2.5">
      <div className="animate-ticker flex gap-[60px] w-max whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="font-mono-custom text-xs text-neutral-400 flex items-center gap-2">
            <span className="text-neutral-600">◆</span>
            <span className="text-white font-bold">{item.label}</span>
            <span className={item.up === true ? "text-[#00ffb4]" : item.up === false ? "text-rose-400" : "text-yellow-400"}>
              {item.value}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
