const Product = require("../models/Product"); 
const Purchase = require("../models/purchase");
const Sales = require("../models/sales");

// 1. Add Product
const addProduct = async (req, res) => {
  try {
    const newProduct = new Product({
      userID: req.body.userId,
      name: req.body.name,
      manufacturer: req.body.manufacturer,
      stock: Number(req.body.stock) || 0,
      description: req.body.description || "",
      batchNo: req.body.batchNo,
      mfgDate: req.body.mfgDate ? new Date(req.body.mfgDate) : null,
      expiryDate: req.body.expiryDate ? new Date(req.body.expiryDate) : null,
    });

    const result = await newProduct.save();
    res.status(200).json(result);
  } catch (err) {
    console.log("Add Product Error:", err);
    res.status(500).send(err);
  }
};

// 2. Get All Products
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({
      userID: req.params.userId,
    }).sort({ _id: -1 });

    res.json(products);
  } catch (err) {
    res.status(500).send(err);
  }
};

// 3. ✅ NEW: Get Total + Previous Products (IMPORTANT 🔥)
const getTotalProducts = async (req, res) => {
  try {
    const products = await Product.find({ userID: req.params.userId }).sort({ _id: 1 });

    const totalProducts = products.length;
    let previousProducts = 0;

    if (products.length > 1) {
      previousProducts = totalProducts - 1;
    } else {
      previousProducts = totalProducts;
    }

    res.json({
      totalProducts,
      previousProducts,
    });

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// 4. Delete Product
const deleteSelectedProduct = async (req, res) => {
  try {
    await Product.deleteOne({ _id: req.params.id });
    await Purchase.deleteMany({ ProductID: req.params.id });
    await Sales.deleteMany({ ProductID: req.params.id });

    res.json({ message: "Deleted Successfully" });
  } catch (err) {
    res.status(500).send(err);
  }
};

// 5. Update Product
const updateSelectedProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const updateData = { ...req.body };

    if (updateData.mfgDate) updateData.mfgDate = new Date(updateData.mfgDate);
    if (updateData.expiryDate) updateData.expiryDate = new Date(updateData.expiryDate);

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      updateData,
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: "Update failed" });
  }
};

// 6. Search Product
const searchProduct = async (req, res) => {
  try {
    const searchTerm = req.query.searchTerm || "";
    const userId = req.query.userId;

    const products = await Product.find({
      userID: userId,
      name: { $regex: searchTerm, $options: "i" },
    });

    res.json(products);
  } catch (err) {
    res.status(500).send(err);
  }
};

module.exports = {
  addProduct,
  getAllProducts,
  getTotalProducts, // ✅ IMPORTANT ADD
  deleteSelectedProduct,
  updateSelectedProduct,
  searchProduct,
};