import jwt from 'jsonwebtoken';
import { env } from '../config/serverConfig.js';

export const verifyToken = (req, res, next) => {
    const token = req.cookies.accessToken || req.headers['authorization']?.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Access token is required'
        });
    }

    jwt.verify(token,env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({
                success: false,
                message: 'Invalid access token'
            });
        }
        req.user = user;
        next();
    });
}