const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

async function initializeDatabase() {
  try {
    // Create database if it doesn't exist
    await pool.query(`
      CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`
    `);

    console.log("Database checked/created successfully.");

    // Create a connection using the database
    const db = await mysql.createPool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    // Create Suppliers table
    await db.query(`
      CREATE TABLE IF NOT EXISTS Suppliers (
        SupplierID INT AUTO_INCREMENT PRIMARY KEY,
        SupplierName VARCHAR(100) NOT NULL,
        ContactNumber VARCHAR(20)
      )
    `);

    // Create Products table
    await db.query(`
      CREATE TABLE IF NOT EXISTS Products (
        ProductID INT AUTO_INCREMENT PRIMARY KEY,
        ProductName VARCHAR(100) NOT NULL,
        Price DECIMAL(10,2) NOT NULL,
        StockQuantity INT NOT NULL,
        SupplierID INT NOT NULL,

        CONSTRAINT fk_products_supplier
        FOREIGN KEY (SupplierID)
        REFERENCES Suppliers(SupplierID)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
      )
    `);

    // Create Sales table
    await db.query(`
      CREATE TABLE IF NOT EXISTS Sales (
        SaleID INT AUTO_INCREMENT PRIMARY KEY,
        ProductID INT NOT NULL,
        QuantitySold INT NOT NULL,
        SaleDate DATE NOT NULL,

        CONSTRAINT fk_sales_product
        FOREIGN KEY (ProductID)
        REFERENCES Products(ProductID)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
      )
    `);

    console.log("Tables checked/created successfully.");

    return db;

  } catch (error) {
    console.error("Database initialization error:", error);
    throw error;
  }
}

module.exports = {
  pool,
  initializeDatabase
};