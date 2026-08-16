import mongoose from "mongoose";
export const connectDB = async (uri) => {
    try {
        const connection = await mongoose.connect(uri);
        console.log(`MongoDB connected: ${connection.connection.host}`);
    }
    catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    }
};
//# sourceMappingURL=db.js.map