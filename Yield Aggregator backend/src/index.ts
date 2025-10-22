import 'dotenv/config';
import express from 'express';
import yieldsRouter from './routes/yields';

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(express.json());

// Routes
app.use('/', yieldsRouter);

// Health check
app.get('/', (req, res) => {
  res.send('DeFi Yield Aggregator API is running!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
