import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import chatbotRoutes from './routes/chatbot.route.js';

const app = express()
dotenv.config()

const port =process.env.PORT || 3000

// middleware
app.use(express.json());
app.use(cors())

// Database Connection code
const mongoUri = process.env.MONGO_URI?.trim().replace(/^"(.*)"$/s, '$1');
if (!mongoUri) {
  throw new Error('MONGO_URI is not set. Please add it to your .env file.');
}

mongoose.connect(mongoUri)
  .then(() => {
    console.log("Connected to MongoDB")
  })
  .catch((error) => {
    console.log("Error connecting to MongoDB:", error)
  })

// Defining Routes
app.use("/bot/v1/", chatbotRoutes)

app.listen(port, () => {
  console.log(`Server is Running on Port ${port}`)
})
