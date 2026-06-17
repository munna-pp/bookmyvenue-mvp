const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Product name is required"], trim: true, index: true, maxlength: 140 },
    description: { type: String, required: [true, "Product description is required"], trim: true, maxlength: 2500 },
    price: { type: Number, required: [true, "Price is required"], min: [0, "Price must be positive"] },
    stock: { type: Number, required: true, min: [0, "Stock cannot be negative"], default: 0 },
    image: { type: String, default: "" },
    metadata: {
      capacity: { type: Number, min: 0 },
      location: { type: String, trim: true, index: true },
      parking: { type: Boolean, default: false },
      ac: { type: Boolean, default: false },
      wifi: { type: Boolean, default: false },
    },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: [true, "Category is required"], index: true },
  },
  { timestamps: true }
);

productSchema.virtual("lowStock").get(function lowStock() {
  const threshold = Number(process.env.LOW_STOCK_THRESHOLD || 10);
  return this.stock <= threshold;
});

productSchema.set("toJSON", { virtuals: true });
productSchema.set("toObject", { virtuals: true });

module.exports = mongoose.model("Product", productSchema);
