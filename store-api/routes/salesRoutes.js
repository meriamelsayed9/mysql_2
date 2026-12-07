const express = require("express");

const {
  createSale,
  getAllSales,
  getSalesByProduct
} = require("../controllers/salesController");

const router = express.Router();

router.post("/", createSale);

router.get("/", getAllSales);

router.get("/product/:productId", getSalesByProduct);

module.exports = router;