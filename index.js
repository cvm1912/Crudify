import express from 'express'
// import cors from cors
import dotenv from 'dotenv'
import * as cors from 'cors';
import {connectDatabase} from './src/config/database.js'
dotenv.config();
connectDatabase();

const app = express();

// middlewares 
app.use(express.json());
// app.use(cors());

const port = process.env.PORT || 5000;


app.get('/',(req,res)=>{
    res.send('server is ready')
})


app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`)
})