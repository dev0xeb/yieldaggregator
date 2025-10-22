import { Router } from 'express';
import { fetchDeFiLlamaYields } from '../adapters/defillama';

const router = Router();

router.get('/yields', async (req, res) => {
  try {
    const { chain, asset } = req.query;

    if (!chain || !asset) {
      return res.status(400).json({ error: 'Missing chain or asset query parameter' });
    }

    const chainStr = chain as string;
    const assetStr = asset as string;

    if (chainStr.toLowerCase() !== 'ethereum' && chainStr.toLowerCase() !== 'sui') {
      return res.status(400).json({ error: 'Invalid chain. Supported chains: ethereum, sui' });
    }

    const yields = await fetchDeFiLlamaYields(chainStr, assetStr);

    res.json(yields);
  } catch (error) {
    console.error('Error in yields route:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
