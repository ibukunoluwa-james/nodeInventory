const express = require('express');
const {
  listItems,
  showCreateItem,
  createItem,
  showEditItem,
  updateItem,
  deleteItem
} = require('../controllers/itemController');

const router = express.Router({ mergeParams: true });

router.get('/', listItems);
router.get('/new', showCreateItem);
router.post('/new', createItem);
router.get('/:id/edit', showEditItem);
router.post('/:id/edit', updateItem);
router.get('/:id/delete', deleteItem);

module.exports = router;
