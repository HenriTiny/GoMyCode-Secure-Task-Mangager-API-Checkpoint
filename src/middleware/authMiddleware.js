import jwt from 'jsonwebtoken';
import AppError from '../utils/appError.js';
import User from '../models/userModel.js';

export const verifyToken = async (req, res, next) => {
    try {
        const token = req.cookies?.jwt;
        if (!token) {
            return next(new AppError('Authentication required.', 401));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        if (!user) {
            return next(new AppError('The user belonging to this token no longer exists.', 401));
        }

        req.user = user;
        next();
    } catch (error) {
        return next(new AppError('Invalid or expired token.', 401));
    }
};
