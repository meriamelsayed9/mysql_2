const { initializeDatabase } = require("../config/db");

let db;

async function getDB() {
  if (!db) {
    db = await initializeDatabase();
  }

  return db;
}

// Create Supplier
async function createSupplier(req, res) {
  try {
    const { SupplierName, ContactNumber } = req.body;

    if (!SupplierName || !ContactNumber) {
      return res.status(400).json({
        message: "SupplierName and ContactNumber are required"
      });
    }

    const database = await getDB();

    const [result] = await database.query(
      `
      INSERT INTO Suppliers (SupplierName, ContactNumber)
      VALUES (?, ?)
      `,
      [SupplierName, ContactNumber]
    );

    res.status(201).json({
      message: "Supplier created successfully",
      supplierId: result.insertId
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to create supplier",
      error: error.message
    });
  }
}

// Get All Suppliers
async function getAllSuppliers(req, res) {
  try {
    const database = await getDB();

    const [suppliers] = await database.query(`
      SELECT *
      FROM Suppliers
    `);

    res.status(200).json(suppliers);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve suppliers",
      error: error.message
    });
  }
}

// Update Supplier
async function updateSupplier(req, res) {
  try {
    const { id } = req.params;
    const { SupplierName, ContactNumber } = req.body;

    if (!SupplierName || !ContactNumber) {
      return res.status(400).json({
        message: "SupplierName and ContactNumber are required"
      });
    }

    const database = await getDB();

    const [result] = await database.query(
      `
      UPDATE Suppliers
      SET
        SupplierName = ?,
        ContactNumber = ?
      WHERE SupplierID = ?
      `,
      [SupplierName, ContactNumber, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Supplier not found"
      });
    }

    res.status(200).json({
      message: "Supplier updated successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to update supplier",
      error: error.message
    });
  }
}

// Delete Supplier
async function deleteSupplier(req, res) {
  try {
    const { id } = req.params;

    const database = await getDB();

    const [result] = await database.query(
      `
      DELETE FROM Suppliers
      WHERE SupplierID = ?
      `,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Supplier not found"
      });
    }

    res.status(200).json({
      message: "Supplier deleted successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to delete supplier",
      error: error.message
    });
  }
}

module.exports = {
  createSupplier,
  getAllSuppliers,
  updateSupplier,
  deleteSupplier
};