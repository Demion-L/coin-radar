import type { TickerItem, FeatureBlockProps } from "../types/landing";

export const TICKER_ITEMS: TickerItem[] = [
  { label: "SOL",        value: "+4.2%",                          up: true  },
  { label: "WHALE ALERT",value: "3 wallets accumulated 18% supply", up: true  },
  { label: "RISK INDEX", value: "MEDIUM",                         up: null  },
  { label: "JUP",        value: "-1.8%",                          up: false },
  { label: "NEW TOKEN",  value: "High whale activity detected",   up: true  },
  { label: "WIF",        value: "+12.4%",                         up: true  },
  { label: "BONK",       value: "Liquidity drop ⚠️",              up: false },
  { label: "PYTH",       value: "+2.1%",                          up: true  },
  { label: "TRENDING",   value: "POPCAT accumulation signal",     up: true  },
];

export const STATS: [string, string][] = [
  ["12K+", "Tokens Analyzed"],
  ["$2.4B", "Volume Tracked"],
  ["98%",  "Accuracy Rate"],
];

export const AI_LINES = [
  { text: "Scanning on-chain activity...",        color: "text-neutral-600",  delay: 0   },
  { text: "3 whale wallets identified",            color: "text-[#00ffb4]",    delay: 0.8 },
  { text: "Accumulation: 18% supply in 6h",       color: "text-white",        delay: 1.6 },
  { text: "Liquidity depth: LOW ⚠️",              color: "text-yellow-400",   delay: 2.4 },
  { text: "Volatility risk: ELEVATED",            color: "text-rose-400",     delay: 3.2 },
  { text: "Risk Score: MEDIUM-HIGH [67/100]",     color: "text-rose-400",     delay: 4.0 },
  { text: "Scenario: Bullish squeeze possible →", color: "text-[#00ffb4]",    delay: 4.8 },
];

export const FEATURES: FeatureBlockProps[] = [
  {
    number: 1,
    title: "Token Analysis",
    desc: "Paste any Solana token and instantly get a full breakdown — holder distribution, whale behavior, liquidity signals, and concentration risk.",
    tags: ["Holder Distribution", "Accumulation", "Liquidity", "Concentration Risk"],
  },
  {
    number: 2,
    title: "AI Insights Layer",
    desc: "Our model interprets on-chain patterns and surfaces plain-language explanations with contextual risk framing — no manual analysis needed.",
    tags: ["Natural Language", "Pattern Detection", "Risk Framing"],
  },
  {
    number: 3,
    title: "Risk Scoring System",
    desc: "Every token gets a dynamic risk score 0–100 based on on-chain behavior patterns, updated in real-time as new blocks confirm.",
    tags: ["Low / Medium / High", "Dynamic Score", "Real-time"],
  },
  {
    number: 4,
    title: "Discovery Layer",
    desc: "Explore trending tokens, newly launched projects, and tokens with whale activity — before the crowd catches on.",
    tags: ["🔥 Trending", "🆕 New Launches", "🐋 Whale Activity"],
  },
];
