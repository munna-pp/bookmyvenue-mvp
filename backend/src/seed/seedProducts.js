require("dotenv").config();
const connectDB = require("../config/db");
const Category = require("../models/Category");
const Product = require("../models/Product");

const categories = [
  { name: "Wedding", description: "Premium wedding halls, lawns and mandaps.", image: "/uploads/category-wedding.jpg" },
  { name: "Corporate", description: "Conference venues and business event spaces.", image: "/uploads/category-corporate.jpg" },
  { name: "Celebration", description: "Birthday, anniversary and private party venues.", image: "/uploads/category-celebration.jpg" },
];

const products = [
  { name: "The Royal Courtyard", description: "Heritage-inspired open-air venue with banquet support.", price: 180000, stock: 8, category: "Wedding", image: "/uploads/royal-courtyard.jpg", metadata: { capacity: 650, location: "Bangalore", parking: true, ac: false, wifi: true } },
  { name: "Amber Grand Ballroom", description: "Luxury indoor ballroom for weddings and receptions.", price: 240000, stock: 5, category: "Wedding", image: "/uploads/amber-ballroom.jpg", metadata: { capacity: 900, location: "Mumbai", parking: true, ac: true, wifi: true } },
  { name: "Navy Boardroom Suites", description: "Executive boardrooms with AV and catering.", price: 45000, stock: 15, category: "Corporate", image: "/uploads/navy-boardroom.jpg", metadata: { capacity: 120, location: "Delhi", parking: true, ac: true, wifi: true } },
  { name: "Parchment Terrace", description: "Rooftop celebration venue with city views.", price: 85000, stock: 12, category: "Celebration", image: "/uploads/parchment-terrace.jpg", metadata: { capacity: 250, location: "Bangalore", parking: false, ac: false, wifi: true } },
];

const seed = async () => {
  await connectDB();
  await Product.deleteMany();
  await Category.deleteMany();
  const insertedCategories = await Category.insertMany(categories);
  const categoryMap = insertedCategories.reduce((acc, category) => ({ ...acc, [category.name]: category._id }), {});
  await Product.insertMany(products.map((product) => ({ ...product, category: categoryMap[product.category] })));
  console.log("Seed data inserted");
  process.exit(0);
};

seed().catch((error) => { console.error(error); process.exit(1); });
