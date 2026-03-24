export const LiveFeed: React.FC = () => {
  return (
    <section className="px-6 py-20 max-w-3xl mx-auto">
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 space-y-4">
        <p className="text-green-400">
          🔥 Whale Alert: 0xA1B bought 120K $MOONCAT
        </p>
        <p className="text-yellow-400">⚠️ Liquidity dropped 12%</p>
        <p className="text-blue-400">📈 Volume increased 340%</p>
      </div>
    </section>
  );
};
