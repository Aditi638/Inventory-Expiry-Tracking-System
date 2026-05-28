const Store = require("../models/store");

// 1. Add Store
const addStore = async (req, res) => {
  try {
    const newStore = new Store({
      userID: req.body.userId,
      name: req.body.name,
      category: req.body.category,
      address: req.body.address,
      city: req.body.city,
      image: req.body.image
    });

    const result = await newStore.save();
    res.status(200).send(result);

  } catch (err) {
    res.status(500).send(err);
  }
};

// 2. Get All Stores
const getAllStores = async (req, res) => {
  try {
    const stores = await Store.find({ userID: req.params.userID }).sort({ _id: -1 });
    res.json(stores);
  } catch (err) {
    res.status(500).send(err);
  }
};

// 3. ✅ NEW: Get Total + Previous Stores (IMPORTANT 🔥)
const getTotalStores = async (req, res) => {
  try {
    const stores = await Store.find({ userID: req.params.userID }).sort({ _id: 1 });

    const totalStores = stores.length;
    let previousStores = 0;

    if (stores.length > 1) {
      previousStores = totalStores - 1;
    } else {
      previousStores = totalStores;
    }

    res.json({
      totalStores,
      previousStores
    });

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// 4. Delete Store
const deleteStore = async (req, res) => {
  try {
    const result = await Store.findByIdAndDelete(req.params.id);

    if (result) {
      res.status(200).send({ message: "Store Deleted Successfully" });
    } else {
      res.status(404).send({ message: "Store Not Found" });
    }

  } catch (err) {
    res.status(500).send(err);
  }
};

// 5. Update Store
const updateStore = async (req, res) => {
  try {
    const updatedStore = await Store.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        category: req.body.category,
        address: req.body.address,
        city: req.body.city,
        image: req.body.image
      },
      { new: true }
    );

    res.status(200).send(updatedStore);

  } catch (err) {
    res.status(500).send(err);
  }
};

module.exports = { 
  addStore, 
  getAllStores, 
  getTotalStores, // ✅ IMPORTANT ADD
  deleteStore, 
  updateStore 
};