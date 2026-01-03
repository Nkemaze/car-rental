import mongoose from "mongoose";

const userschema = new mongoose.Schema({
    name: {
        type: String,
        require: [true, "User's name is required"],
    },
    email: {
        type: String,
        require: [true, "User's email is required"],
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum : ["admin", "customer"],
        default: "customer",
    },
}, {timestamps: true});
export default mongoose.model("User", userschema);