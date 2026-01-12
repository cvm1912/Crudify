import express from 'express'
import dotenv from 'dotenv'
dotenv.config();

const app = express();
app.use(express.json());

const port = process.env.PORT || 5000;


app.get('/',(req,res)=>{
    res.send('server is ready')
})


app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`)
})