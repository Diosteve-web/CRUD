import mongoose from "mongoose";

console.log("Testing MongoDB connection...");

mongoose.connect("mongodb+srv://Database:22334455_Dio@database.whlnsss.mongodb.net/restaurantDB?retryWrites=true&w=majority")
    .then(() => {
        console.log("✅ SUCCESS! MongoDB Connected!");
        console.log("Your database connection is working perfectly.");
        process.exit(0);
    })
    .catch((error) => {
        console.log("❌ FAILED! MongoDB Connection Error:");
        console.log("Error message:", error.message);
        console.log("\nCommon fixes:");
        console.log("1. Check your MongoDB Atlas username and password");
        console.log("2. Go to Network Access and allow your IP (or 0.0.0.0/0)");
        console.log("3. Wait 2-3 minutes after changing Network Access");
        process.exit(1);
    });