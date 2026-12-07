const { initializeDatabase } = require("../config/db");

let db;

async function getDB() {
  if (!db) {
    db = await initializeDatabase();
  }

  return db;
}


// 9. Total quantity sold for each product
async function getTotalQuantitySold(req, res) {
  try {
    const database = await getDB();

    const [results] = await database.query(`
      SELECT
        p.ProductID,
        p.ProductName,
        COALESCE(SUM(s.QuantitySold), 0) AS TotalQuantitySold
      FROM Products p
      LEFT JOIN Sales s
        ON p.ProductID = s.ProductID
      GROUP BY
        p.ProductID,
        p.ProductName
      ORDER BY p.ProductID
    `);

    res.status(200).json(results);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve total quantity sold",
      error: error.message
    });
  }
}
//  Product with highest stock quantity
async function getHighestStockProduct(req, res) {
  try {
    const database = await getDB();

    const [results] = await database.query(`
      SELECT
        ProductID,
        ProductName,
        Price,
        StockQuantity,
        SupplierID
      FROM Products
      ORDER BY StockQuantity DESC
      LIMIT 1
    `);

    if (results.length === 0) {
      return res.status(404).json({
        message: "No products found"
      });
    }

    res.status(200).json(results[0]);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve highest stock product",
      error: error.message
    });
  }
}

//  Suppliers whose names start with F
async function getSuppliersStartingWithF(req, res) {
  try {
    const database = await getDB();

    const [results] = await database.query(`
      SELECT
        SupplierID,
        SupplierName,
        ContactNumber
      FROM Suppliers
      WHERE SupplierName LIKE 'F%'
    `);

    res.status(200).json(results);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve suppliers",
      error: error.message
    });
  }
}
//Products that have never been sold
async function getNeverSoldProducts(req, res) {
  try {
    const database = await getDB();

    const [results] = await database.query(`
      SELECT
        p.ProductID,
        p.ProductName,
        p.Price,
        p.StockQuantity,
        p.SupplierID
      FROM Products p
      LEFT JOIN Sales s
        ON p.ProductID = s.ProductID
      WHERE s.ProductID IS NULL
    `);

    res.status(200).json(results);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve never-sold products",
      error: error.message
    });
  }
}
// Sales details using JOIN
async function getSalesDetails(req, res) {
  try {
    const database = await getDB();

    const [results] = await database.query(`
      SELECT
        p.ProductName,
        s.QuantitySold,
        s.SaleDate
      FROM Sales s
      INNER JOIN Products p
        ON s.ProductID = p.ProductID
      ORDER BY s.SaleDate
    `);

    res.status(200).json(results);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve sales details",
      error: error.message
    });
  }
}
module.exports = {
  getTotalQuantitySold,
  getHighestStockProduct,
  getSuppliersStartingWithF,
  getNeverSoldProducts,
  getSalesDetails
};