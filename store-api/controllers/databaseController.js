const { initializeDatabase } = require("../config/db");

let db;

async function getDB() {
  if (!db) {
    db = await initializeDatabase();
  }

  return db;
}

// Change ContactNumber to VARCHAR(15)
async function changeContactNumber(req, res) {
  try {
    const database = await getDB();

    await database.query(`
      ALTER TABLE Suppliers
      MODIFY ContactNumber VARCHAR(15)
    `);

    res.status(200).json({
      message: "ContactNumber changed to VARCHAR(15) successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to change ContactNumber",
      error: error.message
    });
  }
}


// Add Category column
async function addCategory(req, res) {
  try {
    const database = await getDB();

    await database.query(`
      ALTER TABLE Products
      ADD COLUMN Category VARCHAR(100)
    `);

    res.status(200).json({
      message: "Category column added successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to add Category column",
      error: error.message
    });
  }
}

async function removeCategory(req, res) {
  try {
    const database = await getDB();

    await database.query(`
      ALTER TABLE Products
      DROP COLUMN Category
    `);

    res.status(200).json({
      message: "Category column removed successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to remove Category column",
      error: error.message
    });
  }
}
async function makeProductNameNotNull(req, res) {
  try {
    const database = await getDB();

    await database.query(`
      ALTER TABLE Products
      MODIFY ProductName VARCHAR(100) NOT NULL
    `);

    res.status(200).json({
      message: "ProductName changed to NOT NULL successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to modify ProductName",
      error: error.message
    });
  }
}


module.exports = {
  changeContactNumber,
  addCategory,
  removeCategory,
  makeProductNameNotNull
};