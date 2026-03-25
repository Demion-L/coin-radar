export interface TickerItem {
  label: string;
  value: string;
  up: boolean | null;
}

export interface InsightCardProps {
  icon: string;
  title: string;
  value: string;
  sub: string;
  color: string;
  animClass: string;
}

export interface FeatureBlockProps {
  number: number;
  title: string;
  desc: string;
  tags: string[];
}
