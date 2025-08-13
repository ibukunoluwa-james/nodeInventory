const pool = require('../db/db');

// List items by category
const listItems = async (req, res) => {
  const categoryId = req.params.categoryId;
  const category = await pool.query('SELECT * FROM categories WHERE id = $1', [categoryId]);
  const items = await pool.query('SELECT * FROM items WHERE category_id = $1 ORDER BY id ASC', [categoryId]);
  res.render('items', { category: category.rows[0], items: items.rows });
};

// Show create item form
const showCreateItem = (req, res) => {
  res.render('itemForm', { item: null, categoryId: req.query.categoryId });
};

// Create item
const createItem = async (req, res) => {
  const { name, description, quantity } = req.body;
  await pool.query(
    'INSERT INTO items (category_id, name, description, quantity) VALUES ($1, $2, $3, $4)',
    [req.params.categoryId, name, description, quantity]
  );
  res.redirect(`/categories/${req.params.categoryId}/items`);
};

// Show edit item form
const showEditItem = async (req, res) => {
  const result = await pool.query('SELECT * FROM items WHERE id = $1', [req.params.id]);
  res.render('itemForm', { item: result.rows[0], categoryId: result.rows[0].category_id });
};

// Update item
const updateItem = async (req, res) => {
  const { name, description, quantity } = req.body;
  await pool.query(
    'UPDATE items SET name = $1, description = $2, quantity = $3 WHERE id = $4',
    [name, description, quantity, req.params.id]
  );
  res.redirect(`/categories/${req.params.categoryId}/items`);
};

// Delete item
const deleteItem = async (req, res) => {
  await pool.query('DELETE FROM items WHERE id = $1', [req.params.id]);
  res.redirect(`/categories/${req.params.categoryId}/items`);
};

module.exports = {
  listItems,
  showCreateItem,
  createItem,
  showEditItem,
  updateItem,
  deleteItem
};
