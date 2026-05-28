const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    userID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    manufacturer: {
      type: String,
      required: true,
    },

    stock: {
      type: Number,
      required: true,
    },

    description: String,

    batchNo: {
      type: String,
      required: true,
    },

    mfgDate: {
      type: Date,
      required: true,
    },

    expiryDate: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

// 🔥 FIX (IMPORTANT)
module.exports =
  mongoose.models.product || mongoose.model("product", ProductSchema);