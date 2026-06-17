const Product = require("../models/Product");

const parseNumber = (value) => (value === undefined || value === "" ? undefined : Number(value));
const imagePath = (req) => (req.file ? `/uploads/${req.file.filename}` : undefined);
const parseMetadata = (metadata) => {
  if (!metadata) return undefined;
  if (typeof metadata === "string") return JSON.parse(metadata);
  return metadata;
};

const buildProductPayload = (req) => {
  const payload = { ...req.body };
  if (payload.price !== undefined) payload.price = Number(payload.price);
  if (payload.stock !== undefined) payload.stock = Number(payload.stock);
  if (payload.metadata !== undefined) payload.metadata = parseMetadata(payload.metadata);
  if (imagePath(req)) payload.image = imagePath(req);
  return payload;
};

exports.createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(buildProductPayload(req));
    await product.populate("category");
    res.status(201).json({ success: true, data: product });
  } catch (error) { next(error); }
};

exports.getProducts = async (req, res, next) => {
  try {
    const { search, category, sort = "createdAt", page = 1, limit = 10 } = req.query;
    const minPrice = parseNumber(req.query.minPrice);
    const maxPrice = parseNumber(req.query.maxPrice);
    const query = {};

    if (search) query.$or = [{ name: new RegExp(search, "i") }, { description: new RegExp(search, "i") }];
    if (category) query.category = category;
    if (minPrice !== undefined || maxPrice !== undefined) query.price = {};
    if (minPrice !== undefined) query.price.$gte = minPrice;
    if (maxPrice !== undefined) query.price.$lte = maxPrice;

    const sortMap = { price: { price: 1 }, "-price": { price: -1 }, newest: { createdAt: -1 }, createdAt: { createdAt: -1 }, stock: { stock: 1 } };
    const pageNumber = Math.max(Number(page), 1);
    const pageSize = Math.min(Math.max(Number(limit), 1), 100);
    const skip = (pageNumber - 1) * pageSize;

    const [products, total, lowStockCount] = await Promise.all([
      Product.find(query).populate("category").sort(sortMap[sort] || sortMap.createdAt).skip(skip).limit(pageSize),
      Product.countDocuments(query),
      Product.countDocuments({ stock: { $lte: Number(process.env.LOW_STOCK_THRESHOLD || 10) } }),
    ]);

    res.json({ success: true, data: products, pagination: { page: pageNumber, limit: pageSize, total, pages: Math.ceil(total / pageSize) }, inventory: { lowStockCount } });
  } catch (error) { next(error); }
};

exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate("category");
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, data: product });
  } catch (error) { next(error); }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, buildProductPayload(req), { new: true, runValidators: true }).populate("category");
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, data: product });
  } catch (error) { next(error); }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, message: "Product deleted" });
  } catch (error) { next(error); }
};

exports.updateStock = async (req, res, next) => {
  try {
    const { stock, operation = "set" } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    const amount = Number(stock);
    if (Number.isNaN(amount)) return res.status(400).json({ success: false, message: "stock must be a number" });
    if (operation === "increase") product.stock += amount;
    else if (operation === "reduce") product.stock = Math.max(product.stock - amount, 0);
    else product.stock = amount;

    await product.save();
    await product.populate("category");
    res.json({ success: true, data: product, warning: product.lowStock ? "Low stock warning" : null });
  } catch (error) { next(error); }
};
