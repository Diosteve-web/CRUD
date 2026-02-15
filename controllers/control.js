// import from the database and the function from the database
import Product from "../model/model.js"

// function to get the items
const getProducts = async (req, res) => {
    try {
        const product = await Product.find({});
        res.status(200).json(product)
    }
    catch (error) {
        res.status(500).json({ message: "error" })
    }
};

// the function to get by Id
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.status(200).json({
            success: true,
            data: product
        });
    }
    catch (error) {
        console.error("❌ Error fetching product by ID:", error.message);
        res.status(500).json({
            success: false,
            message: "Error fetching product by ID",
            error: error.message
        });
    }
}

// create a Data
const Post = async (req, res) => {
    try {
        console.log("📝 Creating product with data:", req.body);
        const product = await Product.create(req.body);
        console.log("✅ Product created successfully:", product._id);
        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product
        });
    } catch (error) {
        console.error("❌ Error creating product:", error.message);
        res.status(400).json({
            success: false,
            message: "Error creating product",
            error: error.message
        });
    }
}

const update = async (req, res) => {
    try {
        const { id } = req.params;
        const products = await Product.findByIdAndUpdate(id, req.body);

        if (!products) {
            return res.status(404).json({ message: "not found" })
        }
        const updateProducts = await Product.findById(id);
        res.status(200).json(updateProducts);
    } catch (error) {
        console.error("welcome to the error message", error);
        res.status(500).json({ message: "Error updating product", error: error.message });
    }
};

const deleteU = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ message: "Product deleted successfully", data: product });
    } catch (error) {
        console.error("Error deleting product:", error);
        res.status(500).json({ message: "Error deleting product", error: error.message });
    }
}

export {
    getProducts,
    getProductById,
    Post,
    update,
    deleteU
}
// ```

// **Main fixes in controller:**
// 1. ✅ Fixed `(res,req)` to `(req,res)` in all functions
// 2. ✅ Changed `module.exports` to ES6 `export`
// 3. ✅ Removed MongoDB connection (it belongs in the main server file)
// 4. ✅ Fixed `product.find` to `Product.find` (capital P)

// **Your project structure should be:**
// ```
// project/
// ├── server.js (or index.js)    ← Database connection + Express app
// ├── routes/
// │   └── routes.js               ← Route definitions only
// ├── controllers/
// │   └── control.js              ← Business logic only (this file)
// └── model/
//     └── model.js                ← Schema definition only