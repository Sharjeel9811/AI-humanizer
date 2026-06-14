import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import paymentRoutes from '../Routes/PaymentRoutes.js';
import userRoutes from '../Routes/UserRoutes.js';
import humanizeRoutes from '../Routes/HumanizeRoutes.js';
import connectDb from '../utils/db.js';

connectDb();

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(cors({
  origin: function (origin, callback) {
    const allowed = [
      process.env.CLIENT_URL,
      'http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175', 'http://localhost:5176',
    ].filter(Boolean);
    if (!origin || allowed.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

app.use('/api/users', async (req, res, next) => {
  const conn = await connectDb();
  if (!conn) {
    return res.status(503).json({ message: 'Database not connected. Please check MongoDB configuration.' });
  }
  next();
}, userRoutes);

app.use('/api/payments', async (req, res, next) => {
  const conn = await connectDb();
  if (!conn) {
    return res.status(503).json({ message: 'Database not connected. Please check MongoDB configuration.' });
  }
  next();
}, paymentRoutes);

app.use('/api', humanizeRoutes);

const publicPath = path.join(__dirname, '..', 'public');

if (fs.existsSync(publicPath)) {
  app.use(express.static(publicPath));
  app.get('*', (req, res) => {
    const indexPath = path.join(publicPath, 'index.html');
    if (fs.existsSync(indexPath)) {
      res.sendFile(indexPath);
    } else {
      res.status(200).json({ status: 'ok', message: 'HumanizeAI API' });
    }
  });
} else {
  app.get('*', (req, res) => {
    res.json({ status: 'ok', message: 'HumanizeAI API' });
  });
}

export default app;
