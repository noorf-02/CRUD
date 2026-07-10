const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const cors = require('cors');
app.use(cors());
app.use(express.json());
const port = process.env.PORT;
const connectDb = require('./DB-CONNECTION/dbConnection');
connectDb();
const Router = require('./View/user');

app.use('/', Router);

app.get('/', (req,res)=>{
    res.send('This is the landing page');
});

app.all('/*path', (req,res)=>{
    res.send('This path does not exist');
});

app.listen(port,()=>{
    console.log(`This application is running on ${port}`)
});

