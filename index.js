const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = process.env.PORT || 8080;
const db = require("./db");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");

const { submitEnquiry } = require("./routes/enquiryRoutes")

// ✅ Allow multiple origins for development & production
const allowedOrigins = [
  "http://localhost:5173", // Local development
  "https://frontend-two-topaz-51.vercel.app", // Production (Vercel)
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like Postman or mobile apps)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());

app.use("/api/enquiry",submitEnquiry);


app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});
