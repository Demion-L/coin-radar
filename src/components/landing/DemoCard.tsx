export const DemoCard = () => {
  return (
    <section className="px-6 py-20 flex justify-center">
      <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 max-w-xl w-full">
        <p className="text-gray-400">Token: $MOONCAT</p>
        <p className="text-3xl font-bold">Risk Score: 72/100</p>
        <p className="text-gray-300 mt-2">
          Whale accumulation detected. High volatility risk.
        </p>
      </div>
    </section>
  );
};
