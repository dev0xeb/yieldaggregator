import type { YieldData } from '../types';

export function normalizeYieldData(data: any, platform: string, chain: "Ethereum" | "Sui", asset: string): YieldData {
  // Placeholder normalization logic
  // In a real implementation, this would parse the API response and extract relevant fields
  return {
    platform,
    chain,
    asset,
    apy: data.apy || 0,
    tvl: data.tvl || 0,
    riskScore: data.riskScore || "Medium"
  };
}
