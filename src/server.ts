import express from "express";
import type { Request, Response } from "express";
import authroutes from './routes/authroutes';
import expenseroutes from './routes/expenseroutes';
import cors from 'cors';
import bodyParser from "body-parser";
import dotenv from 'dotenv';
dotenv.config();

import './dbconnect/db';

const app = express();
const PORT = process.env.PORT || 8080;


app.get("/", (req : Request , res : Response) => {
  res.send("Server running ");
});

app.use(bodyParser.json());
app.use(cors());
app.use('/auth', authroutes);
app.use('/expenses', expenseroutes);

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
