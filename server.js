import express from "express";
import mongoose from "mongoose";
import productRouting from "./routes/product.js";
import path from "path";
import { fileURLToPath } from "url";
const server = express();
const PORT = process.env.PORT || 3600;

// Middleware to connect to the JSON parse and encode to form on postman
server.use(express.json());
server.use(express.urlencoded({ extended: false }));

let pathname
//middleware 
const middleware =(req,res,next)=>{
     // 1. DETERMINE THE PATH
     if ( req.url === "/") {
        pathname = path.join(_dirname, 'fronted', 'home.html');
        res.status(200)
        
      next()
     }
    }
        
     
const _filename = url.fileURLToPath(import.meta.url,);
fileURLToPath("fronted","home.html")
const _dirname = path.dirname(_filename);

// static page
server.use(express.static(path.join(path.dirname(url.fileURLToPath(import.meta.url)), 'fronted')));


// Home route

server.get("/",middleware, (req, res,next) => {

    middleware(res,req,next);

    console.log( res.status(200).json({message:"found"}))
   

})

// Routes for the products
server.use("/api/products", productRouting);

// MongoDB connection
const MONGODB_URI = "mongodb+srv://Database:22334455_Dio@database.whlnsss.mongodb.net/restaurantDB?retryWrites=true&w=majority";

console.log("🔄 Attempting to connect to MongoDB...");

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log("✅ Connected to MongoDB database successfully!");
        console.log("📊 Database: restaurantDB");

        server.listen(PORT, () => {
            console.log("🚀 Server is running!");
            console.log(`📍 URL: http://localhost:${PORT}`);
            console.log(`📡 Port: ${PORT}`);
            console.log("\n🎯 Ready to accept requests!");
            console.log("Test in Postman:");
            console.log(`  GET    http://localhost:${PORT}/api/products`);
            console.log(`  GET    http://localhost:${PORT}/api/products/:id`);
            console.log(`  POST   http://localhost:${PORT}/api/products`);
            console.log(`  PUT    http://localhost:${PORT}/api/products/:id`);
            console.log(`  DELETE http://localhost:${PORT}/api/products/:id`);
        });
    })
    .catch((error) => {
        console.error("❌ Failed to connect to MongoDB!");
        console.error("Error message:", error.message);
        console.error("\n🔧 Troubleshooting steps:");
        console.error("1. Check your MongoDB Atlas username and password");
        console.error("2. Verify Network Access settings (allow your IP or 0.0.0.0/0)");
        console.error("3. Make sure your MongoDB cluster is running");
        console.error("4. Wait 2-3 minutes after changing Network Access settings");
        process.exit(1);
    });

// Handle unhandled promise rejections
process.on('unhandledRejection', (error) => {
    console.error('❌ Unhandled Promise Rejection:', error.message);
    process.exit(1);
});