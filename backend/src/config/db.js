const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDb Connected.");
  } catch (error) {
    console.log("Mongodb Connection failed:", error.message);
    process.exit(1);
  }
}

module.exports = connectDB