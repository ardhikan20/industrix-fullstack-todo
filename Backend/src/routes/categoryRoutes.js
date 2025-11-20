const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryControllers');

router.get('/', categoryController.getAll);
router.post('/', categoryController.create);
router.put('/:id', categoryController.update);
router.delete('/:id', categoryController.remove);

module.exports = router;
