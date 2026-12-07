const { initializeDatabase } = require("../config/db");

let db;

async function getDB() {
  if (!db) {
    db = await initializeDatabase();
  }

  return db;
}

// Create Product
async function createProduct(req, res) {
  try {
    const { ProductName, Price, StockQuantity, SupplierID } = req.body;

    if (!ProductName || Price === undefined || StockQuantity === undefined || !SupplierID) {
      return res.status(400).json({
        message: "ProductName, Price, StockQuantity and SupplierID are required"
      });
    }

    const database = await getDB();

    const [result] = await database.query(
      `
      INSERT INTO Products
      (ProductName, Price, StockQuantity, SupplierID)
      VALUES (?, ?, ?, ?)
      `,
      [ProductName, Price, StockQuantity, SupplierID]
    );

    res.status(201).json({
      message: "Product created successfully",
      productId: result.insertId
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to create product",
      error: error.message
    });
  }
}

// Get All Products
async function getAllProducts(req, res) {
  try {
    const database = await getDB();

    const [products] = await database.query(`
      SELECT *
      FROM Products
    `);

    res.status(200).json(products);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve products",
      error: error.message
    });
  }
}

// Get Product By ID
async function getProductById(req, res) {
  try {
    const { id } = req.params;

    const database = await getDB();

    const [products] = await database.query(
      `
      SELECT *
      FROM Products
      WHERE ProductID = ?
      `,
      [id]
    );

    if (products.length === 0) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json(products[0]);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve product",
      error: error.message
    });
  }
}

// Update Product
async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const { ProductName, Price, StockQuantity, SupplierID } = req.body;

    if (!ProductName || Price === undefined || StockQuantity === undefined || !SupplierID) {
      return res.status(400).json({
        message: "ProductName, Price, StockQuantity and SupplierID are required"
      });
    }

    const database = await getDB();

    const [result] = await database.query(
      `
      UPDATE Products
      SET
        ProductName = ?,
        Price = ?,
        StockQuantity = ?,
        SupplierID = ?
      WHERE ProductID = ?
      `,
      [ProductName, Price, StockQuantity, SupplierID, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json({
      message: "Product updated successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to update product",
      error: error.message
    });
  }
}

// Delete Product
async function deleteProduct(req, res) {
  try {
    const { id } = req.params;

    const database = await getDB();

    const [result] = await database.query(
      `
      DELETE FROM Products
      WHERE ProductID = ?
      `,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json({
      message: "Product deleted successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to delete product",
      error: error.message
    });
  }
}
async function updateBreadPrice(req, res) {
  try {
    const database = await getDB();

    const [result] = await database.query(
      `
      UPDATE Products
      SET Price = 25.00
      WHERE ProductName = 'Bread'
      `
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Bread product not found"
      });
    }

    res.status(200).json({
      message: "Bread price updated to 25.00 successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to update Bread price",
      error: error.message
    });
  }
}
async function deleteEggs(req, res) {
  try {
    const database = await getDB();

    const [result] = await database.query(
      `
      DELETE FROM Products
      WHERE ProductName = 'Eggs'
      `
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Eggs product not found"
      });
    }

    res.status(200).json({
      message: "Eggs deleted successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to delete Eggs",
      error: error.message
    });
  }
}
module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  updateBreadPrice,
  deleteEggs
};