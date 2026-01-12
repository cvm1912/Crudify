import { Client } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

export const connectDatabase = async () => {
    try {
        const pgclient = new Client({
            user: process.env.USER,
            password: process.env.PASSWORD,
            host: process.env.HOST,
            port: process.env.DB_PORT,
            database: process.env.DATABASE,
            ssl: process.env.SSL === 'true'
        });

        await pgclient.connect();
        console.log('Database connected successfully');
        return pgclient;

    } catch (err) {
        console.error('Database connection failed:', err.message);
        throw err;
    }
}




