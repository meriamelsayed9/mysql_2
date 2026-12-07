const mysql = require("mysql2/promise");
require("dotenv").config();

async function seedDatabase() {
  let connection;

  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log("Connected to database.");

    // 1. Add supplier
    const [supplierResult] = await connection.query(
      `
      INSERT INTO Suppliers
      (SupplierName, ContactNumber)
      VALUES (?, ?)
      `,
      ["FreshFoods", "01001234567"]
    );

    const supplierId = supplierResult.insertId;

    console.log(`Supplier created with ID: ${supplierId}`);

    // 2. Add products
    const [milkResult] = await connection.query(
      `
      INSERT INTO Products
      (ProductName, Price, StockQuantity, SupplierID)
      VALUES (?, ?, ?, ?)
      `,
      ["Milk", 15.00, 50, supplierId]
    );

    const milkId = milkResult.insertId;

    await connection.query(
      `
      INSERT INTO Products
      (ProductName, Price, StockQuantity, SupplierID)
      VALUES (?, ?, ?, ?)
      `,
      ["Bread", 10.00, 30, supplierId]
    );

    await connection.query(
      `
      INSERT INTO Products
      (ProductName, Price, StockQuantity, SupplierID)
      VALUES (?, ?, ?, ?)
      `,
      ["Eggs", 20.00, 40, supplierId]
    );

    console.log("Products created successfully.");

    // 3. Add sale for Milk
    await connection.query(
      `
      INSERT INTO Sales
      (ProductID, QuantitySold, SaleDate)
      VALUES (?, ?, ?)
      `,
      [milkId, 2, "2025-05-20"]
    );

    console.log("Sale created successfully.");

    console.log("Seed completed successfully.");

  } catch (error) {
    console.error("Seed error:", error.message);

  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

seedDatabase();