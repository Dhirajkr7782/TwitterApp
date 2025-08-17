// src/index.js
import express from 'express';
import morgan from 'morgan';
import { env } from './config/serverConfig.js';
// import tweetRouter from './routes/tweet.js';
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import connectDB from './config/dbConfig.js';
import cookieParser from 'cookie-parser';
import tweetRoutes from './routes/tweet.routes.js';
const app = express();
const PORT = env.PORT || 3000;
app.use(morgan('combined'));
app.use(cookieParser());
app.use(express.json());
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/tweets',tweetRoutes);
app.listen(PORT, () => {
    console.log(`Server is running on port ${env.PORT}`);
    connectDB();
});
