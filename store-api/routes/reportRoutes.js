const express = require("express");

const {
  getTotalQuantitySold,
  getHighestStockProduct,
  getSuppliersStartingWithF,
  getNeverSoldProducts,
  getSalesDetails
} = require("../controllers/reportController");

const router = express.Router();

router.get("/total-sold", getTotalQuantitySold);

router.get("/highest-stock", getHighestStockProduct);

router.get("/suppliers-starting-f", getSuppliersStartingWithF);

router.get("/never-sold", getNeverSoldProducts);

router.get("/sales-details", getSalesDetails);

module.exports = router;