const Sales = require("../models/sales");
const Product = require("../models/Product");

// 1. Add Sales
const addSales = async (req, res) => {
  try {
    const { userID, productID, storeID, stockSold, saleDate, totalSaleAmount } = req.body;

    const qty = Number(stockSold);
    const product = await Product.findById(productID);

    if (!product) return res.status(404).json({ message: "Product not found" });

    if (Number(product.stock) < qty) {
      return res.status(400).json({ message: "Not enough stock" });
    }

    product.stock = Number(product.stock) - qty;
    await product.save();

    const result = await new Sales({
      userID,
      ProductID: productID,
      StoreID: storeID,
      StockSold: qty,
      SaleDate: saleDate,
      TotalSaleAmount: Number(totalSaleAmount),
    }).save();

    res.status(200).json(result);

  } catch (err) {
    res.status(500).json({ error: "Error adding sale" });
  }
};

// 2. Get Sales Data
const getSalesData = async (req, res) => {
  try {
    const data = await Sales.find({ userID: req.params.userID })
      .sort({ _id: -1 })
      .populate("ProductID")
      .populate("StoreID");

    res.json(data);
  } catch {
    res.status(500).json({ error: "Server error" });
  }
};

// 3. Total Sales
const getTotalSalesAmount = async (req, res) => {
  try {
    const sales = await Sales.find({ userID: req.params.userID });

    let total = 0;
    let prev = 0;

    sales.forEach((s) => (total += Number(s.TotalSaleAmount)));

    if (sales.length > 1) {
      prev = total - Number(sales[sales.length - 1].TotalSaleAmount);
    } else {
      prev = total;
    }

    res.json({ totalSaleAmount: total, previousSaleAmount: prev });

  } catch {
    res.status(500).json({ error: "Server error" });
  }
};

// 4. Monthly Sales (FIXED PROPERLY ✅)
const getMonthlySales = async (req, res) => {
  try {
    const sales = await Sales.find({ userID: req.params.userID });

    let monthly = new Array(12).fill(0);

    sales.forEach((sale) => {
      if (sale.SaleDate) {
        const date = new Date(sale.SaleDate);

        if (!isNaN(date)) {
          const month = date.getMonth(); // 0-11
          monthly[month] += Number(sale.TotalSaleAmount);
        }
      }
    });

    res.status(200).json({ salesAmount: monthly });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Monthly sales error" });
  }
};

// 5. Delete Sale
const deleteSales = async (req, res) => {
  try {
    const sale = await Sales.findById(req.params.id);

    if (!sale) return res.status(404).json({ message: "Sale not found" });

    const product = await Product.findById(sale.ProductID);

    if (product) {
      product.stock += Number(sale.StockSold);
      await product.save();
    }

    await Sales.findByIdAndDelete(req.params.id);

    res.json({ message: "Deleted successfully" });

  } catch {
    res.status(500).json({ error: "Delete error" });
  }
};

// 6. Update Sale (IMPORTANT FIX)
const updateSales = async (req, res) => {
  try {
    const oldSale = await Sales.findById(req.params.id);

    const oldQty = Number(oldSale.StockSold);
    const newQty = Number(req.body.stockSold);
    const diff = newQty - oldQty;

    const product = await Product.findById(req.body.productID);

    if (Number(product.stock) < diff) {
      return res.status(400).json({ message: "Not enough stock" });
    }

    product.stock -= diff;
    await product.save();

    const updated = await Sales.findByIdAndUpdate(
      req.params.id,
      {
        ProductID: req.body.productID,
        StoreID: req.body.storeID,
        StockSold: newQty,
        SaleDate: req.body.saleDate,
        TotalSaleAmount: Number(req.body.totalSaleAmount),
      },
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    res.status(500).json({ error: "Update error" });
  }
};

module.exports = {
  addSales,
  getSalesData,
  getTotalSalesAmount,
  getMonthlySales, // ✅ NOW CORRECT
  deleteSales,
  updateSales,
};