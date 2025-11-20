const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todoControllers');

router.get('/', todoController.getTodos);
router.post('/', todoController.createTodo);
router.patch('/:id/toggle', todoController.toggleComplete);
router.get('/:id', todoController.getTodoById);
router.put('/:id', todoController.updateTodo);
router.delete('/:id', todoController.deleteTodo);


module.exports = router;
