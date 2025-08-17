import dotenv  from 'dotenv';
import z from 'zod';
dotenv.config();


const envSchema = z.object({
    PORT: z.string().default('5000'),
    MONGO_URI: z.string().url(),
    JWT_SECRET: z.string().default('your_jwt_secret_key'),
})

const parsedEnv = envSchema.safeParse(process.env);
if (!parsedEnv.success) {
    console.error('Invalid environment variables:', parsedEnv.error.format());
    process.exit(1);
}
export const  env = parsedEnv.data;
