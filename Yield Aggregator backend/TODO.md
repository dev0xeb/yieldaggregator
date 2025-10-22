# TODO List for DeFi Yield Aggregator Backend

- [x] Create src/types/index.ts with the YieldData interface
- [x] Create src/utils/normalize.ts to standardize APY data format
- [x] Create src/adapters/eth/aave.ts to fetch APY for asset from Aave (placeholder implementation)
- [x] Create src/adapters/sui/navi.ts to fetch APY for asset from NAVI (placeholder implementation)
- [x] Create src/routes/yields.ts to handle the GET /yields endpoint
- [x] Create src/index.ts as the main server entry point
- [x] Update package.json scripts to include a dev script using ts-node-dev
- [x] Remove or ignore the existing index.js

- [x] Run npm run dev to start the server
- [x] Test the API with sample requests (e.g., GET /yields?chain=ethereum&asset=USDC)
- [x] Add error handling and real API integrations for adapters as needed

- [x] Create src/adapters/defillama.ts to fetch yield data from DeFi Llama
- [x] Update src/routes/yields.ts to use DeFi Llama adapter and filter by chain/asset
- [x] Remove old individual protocol adapters (aave.ts, navi.ts)
- [x] Test API with DeFi Llama data
