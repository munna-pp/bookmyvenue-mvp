const express = require("express");
const upload = require("../middleware/upload");
const controller = require("../controllers/productController");
const router = express.Router();

router.route("/").post(upload.single("image"), controller.createProduct).get(controller.getProducts);
router.route("/:id").get(controller.getProduct).put(upload.single("image"), controller.updateProduct).delete(controller.deleteProduct);
router.put("/:id/stock", controller.updateStock);

module.exports = router;
