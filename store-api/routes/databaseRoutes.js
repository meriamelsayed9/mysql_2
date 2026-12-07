const express = require("express");

const {
  changeContactNumber,
  addCategory,
  removeCategory,
  makeProductNameNotNull
} = require("../controllers/databaseController");

const router = express.Router();

router.put("/contact-number", changeContactNumber);

router.post("/add-category", addCategory);

router.delete("/remove-category", removeCategory);

router.put("/product-name-not-null", makeProductNameNotNull);

module.exports = router;