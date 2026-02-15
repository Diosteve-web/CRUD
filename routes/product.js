import express from "express";
import { getProducts, getProductById, Post, update, deleteU } from "../controllers/control.js";

const productRouting = express.Router();

// Get all products
productRouting.get("/", getProducts);

// Get product by id
productRouting.get("/:id", getProductById);

// Create a product
productRouting.post("/", Post);

// Update a product
productRouting.put("/:id", update);

// Delete a product
productRouting.delete("/:id", deleteU);

export default productRouting;
