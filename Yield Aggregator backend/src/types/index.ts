export interface YieldData {
  platform: string;
  chain: "Ethereum" | "Sui";
  asset: string;
  apy: number;
  tvl: number;
  riskScore: "Low" | "Medium" | "High";
}
