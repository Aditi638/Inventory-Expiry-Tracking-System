const mongoose = require("mongoose");

const StoreSchema = new mongoose.Schema(
  {
    userID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      default: "",   // ✅ optional
      trim: false,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

// ✅ Overwrite error fix (important)
module.exports =
  mongoose.models.store || mongoose.model("store", StoreSchema);
