const pool = require('../db/db');

// List all categories
const listCategories = async (req, res) => {
  const result = await pool.query('SELECT * FROM categories ORDER BY id ASC');
  res.render('categories', { categories: result.rows });
};

// Show category creation form
const showCreateCategory = (req, res) => {
  res.render('categoryForm', { category: null });
};

// Create new category
const createCategory = async (req, res) => {
  const { name, description } = req.body;
  await pool.query('INSERT INTO categories (name, description) VALUES ($1, $2)', [name, description]);
  res.redirect('/');
};

// Show category edit form
const showEditCategory = async (req, res) => {
  const result = await pool.query('SELECT * FROM categories WHERE id = $1', [req.params.id]);
  res.render('categoryForm', { category: result.rows[0],  });
};

// Update category
const updateCategory = async (req, res) => {
  const { name, description } = req.body;
  await pool.query('UPDATE categories SET name = $1, description = $2 WHERE id = $3', [name, description, req.params.id]);
  res.redirect('/');
};

// Delete category
const deleteCategory = async (req, res) => {
  await pool.query('DELETE FROM categories WHERE id = $1', [req.params.id]);
  res.redirect('/');
};

module.exports = {
  listCategories,
  showCreateCategory,
  createCategory,
  showEditCategory,
  updateCategory,
  deleteCategory
};
