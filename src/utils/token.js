import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_key";
export const generateAccessToken = (User)=>{
    return jwt.sign(
        {
            id: User._id,
            username: User.username,
            email: User.email
        },
        JWT_SECRET,
        { expiresIn: '1h' }
    );
}

export const generateRefreshToken = (User)=>{
    return jwt.sign(
        {
            id: User._id,
            username: User.username,
            email: User.email
        },
        JWT_SECRET,
        { expiresIn: '7d' }
    );
}