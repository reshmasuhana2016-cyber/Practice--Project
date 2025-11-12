import mongoose from "mongoose";

const ConnectDB = async() => {
    try {
        console.log("MONGO_URI:", process.env.MONGO_URI)
        const conn = mongoose.connect(process.env.MONGO_URI)
        console.log("Mongo db connected");

    } catch(error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
}

export default ConnectDB;