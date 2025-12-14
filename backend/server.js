import express from 'express';
const app = express();
const port = 3000;
import 'dotenv/config';
import authRoutes from "./auth.routes.js";
import cors from "cors";
import {rateLimiter} from "./middleware/ratelimit.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";
import { protect } from "./middleware/auth.middleware.js";
  

app.use(cors());
app.use(express.json()); // REQUIRED to parse JSON bodies

app.use(rateLimiter);
app.use("/api/auth", authRoutes);
app.use(errorHandler);


// config/db.js
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
   if (!uri) throw new Error('MONGO_URI is not set');
     const conn = await mongoose.connect(uri);
    console.log("MongoDB Connected:", conn.connection.host);
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1); // stop app if connection fails
  }
};

export default connectDB;




app.get("/", protect, (req, res) => {
  res.send("This is the protected landing page!");
});


app.get('/login', (req, res) => {
  res.send('This is the login page!')
})

app.get('/signup', (req, res) => {
  res.send('This is the signup page!')
})

app.get("/dashboard", protect, (req, res) => {
  res.send("This is the dashboard page!");
});

app.post("/test", (req, res) => {
  console.log("TEST ROUTE HIT");
  res.json({ ok: true });
});


// start server only after DB connection succeeds
;(async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`Example app listening on port ${port}`);
    });
  } catch (err) {
    console.error('Failed to start server due to DB error:', err.message || err);
    process.exit(1);
  }
})();
