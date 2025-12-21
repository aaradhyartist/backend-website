import express from "express";
import cors from "cors";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/modules/auth/auth.route.js"
import userRoutes from "./src/modules/user/user.route.js"
import contactRoutes from "./src/modules/contact/contact.route.js"
import settingRoutes from "./src/modules/setting/setting.route.js"
import newsletterRoutes from "./src/modules/newsletter/newsletter.route.js";
import dotenv from "dotenv";
import { initSocket } from "./src/utils/socket.js";
import http from "http";
import bodyParser from "body-parser";



dotenv.config();

const app = express();

const server = http.createServer(app);

// Core middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());


// Git Worker 


// DB init
connectDB();



// Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes)
app.use("/api/contact", contactRoutes)
app.use("/api/settings", settingRoutes)
// app.use("/api/newsletter", newsletterRoutes);

// Initialize socket
initSocket(server);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`); 
});
