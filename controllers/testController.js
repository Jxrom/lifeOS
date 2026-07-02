const pool = require("../config/db");

const getTestDB = async (req, res) => {
  const result = await pool.query("SELECT NOW()");

  res.json({ status: result.rows });
};

module.exports = { getTestDB };
