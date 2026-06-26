const pool = require("../config/db");

exports.createTask = async (title) => {
  const result = await pool.query(
    "INSERT INTO tasks (title) VALUES ($1) RETURNING *",
    [title],
  );

  return result.rows[0];
};

exports.getTasks = async () => {
  const result = await pool.query("SELECT * FROM tasks ORDER BY id");

  return result.rows;
};

exports.getTask = async (id) => {
  const result = await pool.query("SELECT * FROM tasks WHERE id = $1", [id]);

  return result.rows[0];
};

exports.updateTask = async (id, title) => {
  const result = await pool.query(
    "UPDATE tasks SET title = $1 WHERE id = $2 RETURNING *",
    [title, id],
  );

  return result.rows[0];
};

exports.deleteTask = async (id) => {
  const result = await pool.query(
    "DELETE FROM tasks WHERE id = $1 RETURNING *",
    [id],
  );

  return result.rows[0];
};
