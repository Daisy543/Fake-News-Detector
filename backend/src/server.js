import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import verifyRoutes from './routes/verify.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'fake-news-detector-backend' });
});

app.use('/api/verify', verifyRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
