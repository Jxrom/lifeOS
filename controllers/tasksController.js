const pool = require("../config/db");

const createTask = async (req, res) => {
  const { title, dueDate } = req.body;
  const userId = req.user.id;

  try {
    const result = await pool.query(
      "INSERT INTO tasks (user_id, title, due_date) VALUES ($1, $2, $3) RETURNING id, user_id, title, due_date",
      [userId, title, dueDate],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const readTasks = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM tasks");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, dueDate } = req.body;
  const userId = req.user.id;

  try {
    const result = await pool.query(
      "UPDATE tasks SET title = $1, due_date = $2 WHERE id = $3 AND user_id = $4 RETURNING *",
      [title, dueDate, id, userId],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const deleteTask = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "DELETE from tasks WHERE id = $1 RETURNING *",
      [id],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const markAsDone = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const result = await pool.query(
      "UPDATE tasks SET is_done = NOT is_done WHERE id = $1 AND user_id = $2 RETURNING *",
      [id, userId],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createTask, readTasks, updateTask, deleteTask, markAsDone };
