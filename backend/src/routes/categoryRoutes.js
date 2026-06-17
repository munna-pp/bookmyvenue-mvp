const express = require("express");
const upload = require("../middleware/upload");
const controller = require("../controllers/categoryController");
const router = express.Router();

router.route("/").post(upload.single("image"), controller.createCategory).get(controller.getCategories);
router.route("/:id").get(controller.getCategory).put(upload.single("image"), controller.updateCategory).delete(controller.deleteCategory);

module.exports = router;
