import mongoose from "mongoose";

const connectDB = async () => {
    const mongoURI = process.env.MONGO_URI;
    console.log("🔍 Connecting to MongoDB:", mongoURI ? "[set]" : "[missing]");

    if (!mongoURI) {
        console.error("❌ No MongoDB URI found. Set MONGO_URI in environment.");
        process.exit(1);
    }

    try {
        await mongoose.connect(mongoURI, { serverSelectionTimeoutMS: 10000 });
        console.log("✅ MongoDB connected");
    } catch (err) {
        console.error("❌ MongoDB connection error:", err.message);
        throw err;
    }
};

export default connectDB;