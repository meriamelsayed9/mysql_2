const express = require("express");
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  updateBreadPrice,
  deleteEggs
} = require("../controllers/productController");
const router = express.Router();

router.put("/bread/price", updateBreadPrice);
router.delete("/eggs", deleteEggs);

router.post("/", createProduct);
router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);


module.exports = router;