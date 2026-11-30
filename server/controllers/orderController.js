const { pool } = require("../config/db");

// POST /api/orders
// Body: { fullName, address, city, zip, items: [{ id, price, quantity }] }
exports.createOrder = async (req, res) => {
  const { fullName, address, city, zip, items } = req.body;
  if (!fullName || !address || !city || !zip || !items || items.length === 0) {
    return res.status(400).json({ message: "Missing address details or empty cart" });
  }

  const total = items.reduce((sum, i) => sum + Number(i.price) * i.quantity, 0);
  const userId = req.user ? req.user.id : null; // null for guests

  // Use a transaction so the order and its items are saved together or not at all
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [order] = await conn.query(
      "INSERT INTO orders (user_id, full_name, address, city, zip, total) VALUES (?, ?, ?, ?, ?, ?)",
      [userId, fullName, address, city, zip, total.toFixed(2)]
    );

    for (const item of items) {
      await conn.query(
        "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)",
        [order.insertId, item.id, item.quantity, item.price]
      );
    }

    await conn.commit();
    res.status(201).json({ message: "Order placed", orderId: order.insertId });
  } catch (err) {
    await conn.rollback();
    console.error(err);
    res.status(500).json({ message: "Could not place order" });
  } finally {
    conn.release();
  }
};
