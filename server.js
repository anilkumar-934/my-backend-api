const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// 1. Config
dotenv.config();

const app = express();

// 2. Middlewares
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// 3. Routes 
const applyRoutes = require('./routes/apply');
const appointmentRoutes = require('./routes/appointment'); 
const contactRoutes = require("./routes/contact"); // పాత్ చూసుకో
app.use("/api/contact", contactRoutes);

app.use('/api', applyRoutes); 
app.use('/api/appointments', appointmentRoutes); 
app.use('/api/contact', contactRoutes); // <--- ఇది కూడా యాడ్ చేయాలి

// 4. MongoDB Connection
const MONGO_URI = "mongodb+srv://anilmkumar:admin123@carrerpath.p2edc1l.mongodb.net/sukhi_homes?retryWrites=true&w=majority";

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully!"))
  .catch(err => console.log("❌ DB connection error:", err));

// 5. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));