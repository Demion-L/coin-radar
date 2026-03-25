import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

export default function Dashboard() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <WalletMultiButton />
    </div>
  );
}