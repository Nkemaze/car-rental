import mongoose  from "mongoose";

const carSchema = new mongoose.Schema({
    brand:{
        type : String,
        required : [true, "Car brand is required"]
    },
    model: {
        type : String,
        required : [true, "Car Model is required"],
    },
    priceperday: {
        type : Number,
        required : [true, "Price per day is required"],
    },
    Status: {
        type : String,
        enum : ["Available", "Unavailable"],
        default : "Available",
    },
    image: [{
        type : String,
    }],
},{timestamps:true});
export default mongoose.model("Car", carSchema);