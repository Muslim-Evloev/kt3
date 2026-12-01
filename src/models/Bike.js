import mongoose from "mongoose";

const bikeSchema = new mongoose.Schema({
    model: {
        type: String,
        required: [true, "Укажите модель велосипеда!"],
        trim: true
    },
    type: {
        type: String,
        required: [true, "Укажите тип велосипеда!"],
        trim: true
    },
    pricePerHour: {
        type: Number,
        required: [true, "Укажите цену за час!"],
        min: [0, "Цена не может быть отрицательной!"]
    },
    image: {
        type: String,
        default: ""
    },
    status: {
        type: String,
        default: "available"
    }
});

export default mongoose.model("Bike", bikeSchema);
