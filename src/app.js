import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import passport from 'passport';
import xss from 'xss-clean';
import mongoSanitize from 'express-mongo-sanitize';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import { globalErrorHandler } from './middleware/errorMiddleware.js';
import AppError from './utils/appError.js';
import './config/passport.js';

const app = express();

app.enable('trust proxy');

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());
app.use(passport.initialize());
app.use(xss());
app.use(mongoSanitize());

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: { status: 'fail', message: 'Too many login attempts, please try again later.' }
});

app.use('/auth/login', loginLimiter);
app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);

app.all('*', (req, res, next) => {
    next(new AppError(`Cannot find ${req.originalUrl} on this server.`, 404));
});

app.use(globalErrorHandler);

export default app;
