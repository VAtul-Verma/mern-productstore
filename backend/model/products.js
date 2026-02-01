import mongoose, { Types } from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: true
    }
}, {
    timestamps: true   //createdAt and UpdatedAt

});
const Product = mongoose.model("Product", productSchema);  //mongoose take the `Product` and convert it into `products`
export default Product