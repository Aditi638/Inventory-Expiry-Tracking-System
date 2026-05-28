const Purchase = require("../models/purchase");
const purchaseStock = require("./purchaseStock");
const Product = require("../models/Product");

// 1. ✅ ADD PURCHASE (WORKING PERFECT)
const addPurchase = async (req, res) => {
  try {
    const {
      userID,
      productID,
      quantityPurchased,
      purchaseDate,
      totalPurchaseAmount,
    } = req.body;

    const qty = Number(quantityPurchased);

    const addPurchaseDetails = new Purchase({
      userID,
      ProductID: productID,
      QuantityPurchased: qty,
      PurchaseDate: purchaseDate,
      TotalPurchaseAmount: Number(totalPurchaseAmount),
    });

    const result = await addPurchaseDetails.save();

    // 🔥 STOCK INCREASE
    await purchaseStock(productID, qty);

    res.status(200).json(result);

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Error adding purchase" });
  }
};

// 2. ✅ UPDATE PURCHASE (MAIN FIX 🔥🔥🔥)
const updatePurchase = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      productID,
      quantityPurchased,
      purchaseDate,
      totalPurchaseAmount,
    } = req.body;

    // 🔍 OLD PURCHASE
    const oldPurchase = await Purchase.findById(id);

    if (!oldPurchase) {
      return res.status(404).json({ message: "Purchase not found" });
    }

    const oldQty = Number(oldPurchase.QuantityPurchased);
    const newQty = Number(quantityPurchased);

    // 🧠 DIFFERENCE CALCULATION
    const diff = newQty - oldQty;

    // 🔍 PRODUCT FETCH
    const product = await Product.findById(productID);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // 🔥 STOCK UPDATE (REAL FIX)
    product.stock = Number(product.stock) + diff;
    await product.save();

    // 🔁 PURCHASE UPDATE
    const updatedPurchase = await Purchase.findByIdAndUpdate(
      id,
      {
        ProductID: productID,
        QuantityPurchased: newQty,
        PurchaseDate: purchaseDate,
        TotalPurchaseAmount: Number(totalPurchaseAmount),
      },
      { new: true }
    );

    res.status(200).json(updatedPurchase);

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Update purchase error" });
  }
};

// 3. ✅ DELETE PURCHASE (STOCK REVERSE 🔥)
const deletePurchase = async (req, res) => {
  try {
    const purchase = await Purchase.findById(req.params.id);

    if (!purchase) {
      return res.status(404).json({ message: "Purchase not found" });
    }

    const product = await Product.findById(purchase.ProductID);

    if (product) {
      // 🔥 STOCK REVERSE
      product.stock =
        Number(product.stock) - Number(purchase.QuantityPurchased);
      await product.save();
    }

    await Purchase.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Purchase Deleted Successfully" });

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 4. GET ALL PURCHASE DATA
const getPurchaseData = async (req, res) => {
  try {
    const findAllPurchaseData = await Purchase.find({
      userID: req.params.userID,
    })
      .sort({ _id: -1 })
      .populate("ProductID");

    res.json(findAllPurchaseData);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// 5. GET TOTAL + PREVIOUS PURCHASE
const getTotalPurchaseAmount = async (req, res) => {
  try {
    const purchaseData = await Purchase.find({
      userID: req.params.userID,
    }).sort({ _id: 1 });

    let totalPurchaseAmount = 0;
    let previousPurchaseAmount = 0;

    purchaseData.forEach((purchase) => {
      totalPurchaseAmount += Number(purchase.TotalPurchaseAmount);
    });

    if (purchaseData.length > 1) {
      const latestPurchase = purchaseData[purchaseData.length - 1];
      previousPurchaseAmount =
        totalPurchaseAmount - Number(latestPurchase.TotalPurchaseAmount);
    } else {
      previousPurchaseAmount = totalPurchaseAmount;
    }

    res.json({
      totalPurchaseAmount,
      previousPurchaseAmount,
    });

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = {
  addPurchase,
  updatePurchase,
  deletePurchase,
  getPurchaseData,
  getTotalPurchaseAmount,
};