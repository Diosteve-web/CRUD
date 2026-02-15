import mongoose from "mongoose";

// Product schema definition
const productSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Please enter the name of the product"],
        },
        price: {
            type: Number,
            required: [true, "Please enter the price of the product"],
            default: 0,
        },
        description: {
            type: String,
            required: [true, "Please enter the description of the product"],
        },
        //optional the  for stateup 
        image: {
            type: String,
            required: false,
        }
    },
    {
        timestamps: true, // Note: lowercase 't' in timestamps
    }
);

// Create and export the model
// 'Product' is the model name and productSchema is the schema
const Product = mongoose.model("Product", productSchema);

export default Product;