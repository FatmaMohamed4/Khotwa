const app = require("./app");
const pool = require("./config/database");

const PORT = process.env.PORT || 3500;

const startServer = async () => {
  try {
    const result = await pool.query(
      "SELECT current_database(), NOW()"
    );

    console.log("PostgreSQL Connected Successfully");
    console.log(result.rows[0]);

    app.listen(PORT, () => {
      console.log(`Khotwa Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Database Connection Failed:", error);
  }
};

startServer();