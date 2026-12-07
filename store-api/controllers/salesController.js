const { initializeDatabase } = require("../config/db");

let db;

async function getDB() {
  if (!db) {
    db = await initializeDatabase();
  }

  return db;
}

// Create Sale
async function createSale(req, res) {
  try {
    const { ProductID, QuantitySold, SaleDate } = req.body;

    if (!ProductID || !QuantitySold || !SaleDate) {
      return res.status(400).json({
        message: "ProductID, QuantitySold and SaleDate are required"
      });
    }

    if (QuantitySold <= 0) {
      return res.status(400).json({
        message: "QuantitySold must be greater than 0"
      });
    }

    const database = await getDB();

    // Check if product exists
    const [products] = await database.query(
      `
      SELECT ProductID, StockQuantity
      FROM Products
      WHERE ProductID = ?
      `,
      [ProductID]
    );

    if (products.length === 0) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    // Check available stock
    if (products[0].StockQuantity < QuantitySold) {
      return res.status(400).json({
        message: "Insufficient stock"
      });
    }

    // Insert sale
    const [result] = await database.query(
      `
      INSERT INTO Sales
      (ProductID, QuantitySold, SaleDate)
      VALUES (?, ?, ?)
      `,
      [ProductID, QuantitySold, SaleDate]
    );

    // Update product stock
    await database.query(
      `
      UPDATE Products
      SET StockQuantity = StockQuantity - ?
      WHERE ProductID = ?
      `,
      [QuantitySold, ProductID]
    );

    res.status(201).json({
      message: "Sale recorded successfully",
      saleId: result.insertId
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to record sale",
      error: error.message
    });
  }
}


// Get All Sales
async function getAllSales(req, res) {
  try {
    const database = await getDB();

    const [sales] = await database.query(`
      SELECT *
      FROM Sales
    `);

    res.status(200).json(sales);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve sales",
      error: error.message
    });
  }
}


// Get Sales For Specific Product
async function getSalesByProduct(req, res) {
  try {
    const { productId } = req.params;

    const database = await getDB();

    const [sales] = await database.query(
      `
      SELECT *
      FROM Sales
      WHERE ProductID = ?
      `,
      [productId]
    );

    res.status(200).json(sales);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve product sales",
      error: error.message
    });
  }
}


module.exports = {
  createSale,
  getAllSales,
  getSalesByProduct
};