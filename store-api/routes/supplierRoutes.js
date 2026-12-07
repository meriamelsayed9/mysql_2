const express = require("express");

const {
  createSupplier,
  getAllSuppliers,
  updateSupplier,
  deleteSupplier
} = require("../controllers/supplierController");

const router = express.Router();

router.post("/", createSupplier);

router.get("/", getAllSuppliers);

router.put("/:id", updateSupplier);

router.delete("/:id", deleteSupplier);

module.exports = router;