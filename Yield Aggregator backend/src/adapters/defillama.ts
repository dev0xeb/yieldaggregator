import axios from 'axios';
import type { YieldData } from '../types';
import { normalizeYieldData } from '../utils/normalize';

interface DeFiLlamaPool {
  pool: string;
  chain: string;
  project: string;
  symbol: string;
  tvlUsd: number;
  apy: number;
  underlyingTokens: string[];
  rewardTokens: string[];
  poolMeta?: string;
  url?: string;
  apyBase?: number;
  apyReward?: number;
  ilRisk?: string;
  exposure?: string;
}

export async function fetchDeFiLlamaYields(chain?: string, asset?: string): Promise<YieldData[]> {
  try {
    const response = await axios.get('https://yields.llama.fi/pools');
    const pools: DeFiLlamaPool[] = response.data.data;

    let filteredPools = pools;

    // Filter by chain if specified
    if (chain) {
      filteredPools = filteredPools.filter(pool =>
        pool.chain.toLowerCase() === chain.toLowerCase()
      );
    }

    // Filter by asset symbol if specified
    if (asset) {
      filteredPools = filteredPools.filter(pool =>
        pool.symbol.toLowerCase() === asset.toLowerCase()
      );
    }

    // Sort by APY descending and take top 5
    filteredPools.sort((a, b) => (b.apy || 0) - (a.apy || 0));
    const topPools = filteredPools.slice(0, 5);

    // Normalize to our YieldData format
    const yields: YieldData[] = topPools.map(pool => {
      // Map chain names to our supported chains
      let normalizedChain: "Ethereum" | "Sui" = "Ethereum";
      if (pool.chain.toLowerCase() === 'sui') {
        normalizedChain = "Sui";
      } else if (pool.chain.toLowerCase() === 'ethereum') {
        normalizedChain = "Ethereum";
      }

      // Determine risk score based on available data
      let riskScore: "Low" | "Medium" | "High" = "Medium";
      if (pool.ilRisk === 'no' || pool.ilRisk === 'low') {
        riskScore = "Low";
      } else if (pool.ilRisk === 'high') {
        riskScore = "High";
      }

      return normalizeYieldData({
        apy: pool.apy || 0,
        tvl: pool.tvlUsd || 0,
        riskScore
      }, pool.project, normalizedChain, pool.symbol);
    });

    return yields;
  } catch (error) {
    console.error('Error fetching DeFi Llama yields:', error);
    throw new Error('Failed to fetch yield data from DeFi Llama');
  }
}
