import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import LandingPage from "./pages/LandingPage";

function App() {
  return (
    <div style={{ padding: 40 }}>
      <h1>AI Memecoin Radar</h1>

      <WalletMultiButton />
      <LandingPage />
    </div>
  );
}

export default App;
