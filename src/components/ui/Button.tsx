export const Button = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <button
      className={`text-lg px-10 py-6 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 hover:scale-110 transition-transform shadow-xl shadow-pink-500/40 ${className}`}
    >
      {children}
    </button>
  );
};
