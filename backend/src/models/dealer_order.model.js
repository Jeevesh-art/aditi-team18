const db = require("../config/db");

exports.getAll = async () => {
  const [rows] = await db.query("SELECT * FROM dealer_orders");
  return [rows];
};

exports.getById = async (id) => {
  const [rows] = await db.query(
    "SELECT * FROM dealer_orders WHERE id = ?",
    [id]
  );
  return [rows];
};

exports.create = async ({ dealer_id, vehicle_id, order_status }) => {
  const [result] = await db.query(
    "INSERT INTO dealer_orders (dealer_id, vehicle_id, order_status) VALUES (?, ?, ?)",
    [dealer_id, vehicle_id, order_status || "pending"]
  );
  return [result];
};

exports.update = async (id, { dealer_id, vehicle_id, order_status }) => {
  await db.query(
    "UPDATE dealer_orders SET dealer_id = ?, vehicle_id = ?, order_status = ? WHERE id = ?",
    [dealer_id, vehicle_id, order_status, id]
  );
};

exports.delete = async (id) => {
  await db.query("DELETE FROM dealer_orders WHERE id = ?", [id]);
};
