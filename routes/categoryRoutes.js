const express = require('express');
const {
  listCategories,
  showCreateCategory,
  createCategory,
  showEditCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');

const router = express.Router();

router.get('/', listCategories);
router.get('/categories/new', showCreateCategory);
router.post('/categories/new', createCategory);
router.get('/categories/:id/edit', showEditCategory);
router.post('/categories/:id/edit', updateCategory);
router.get('/categories/:id/delete', deleteCategory);

module.exports = router;
