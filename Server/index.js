import cookieParser from 'cookie-parser';
import cors from 'cors';
import 'dotenv/config';
import express from 'express';
import paymentRoutes from './Routes/PaymentRoutes.js';
import userRoutes from './Routes/UserRoutes.js';
import humanizeRoutes from './Routes/HumanizeRoutes.js';
import connectDb from './utils/db.js';

const app=express();

const PORT=5000;

app.use(cors({
  origin: function (origin, callback) {
    const allowed = [process.env.CLIENT_URL, 'http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175', 'http://localhost:5176'].filter(Boolean);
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

await connectDb();

app.use('/api/users', userRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api', humanizeRoutes);

app.get('/',(req,res)=>{
  res.send('Hello World');

})

app.listen(PORT,()=>{
  console.log(`Server is running on port ${PORT}`);
})
