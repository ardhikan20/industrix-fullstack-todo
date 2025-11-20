const {Op} = require('sequelize');
const { Todo, Category } = require('../models');

module.exports = {

  getTodos: async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const offset = (page - 1) * limit;

    const where = search ? { title: { [Op.iLike]: `%${search}%` } } : {};

    const { count, rows } = await Todo.findAndCountAll({
      where,
      include: [
        {
          model: Category,
          as: 'category', 
          attributes: ['id', 'name', 'color']
        }
      ],
      limit,
      offset,
      order: [['id', 'ASC']]
    });
    
    res.json({
      data: rows,
      pagination: {
        current_page: page,
        per_page: limit,
        total: count,
        total_pages: Math.ceil(count / limit)
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
},

  createTodo: async (req, res) => {
    try {
      const todo = await Todo.create(req.body);
      
      const todoWithCategory = await Todo.findByPk(todo.id, {
        include: [
          {
            model: Category,
            as: 'category',
            attributes: ['id', 'name', 'color']
          }
        ]
      });
      
      res.json(todoWithCategory);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  getTodoById: async (req, res) => {
    try {
      const todo = await Todo.findByPk(req.params.id, { 
        include: [
          {
            model: Category,
            as: 'category',
            attributes: ['id', 'name', 'color']
          }
        ]
      });
      if (!todo) return res.status(404).json({ error: 'Not found' });
      res.json(todo);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  updateTodo: async (req, res) => {
    try {
      const todo = await Todo.findByPk(req.params.id);
      if (!todo) return res.status(404).json({ error: 'Not found' });

      await todo.update(req.body);
      
      const todoWithCategory = await Todo.findByPk(todo.id, {
        include: [
          {
            model: Category,
            as: 'category',
            attributes: ['id', 'name', 'color']
          }
        ]
      });
      
      res.json(todoWithCategory);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  deleteTodo: async (req, res) => {
    try {
      await Todo.destroy({ where: { id: req.params.id } });
      res.json({ message: 'Deleted' });
    } catch (err) {
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  toggleComplete: async (req, res) => {
    try {
      const todo = await Todo.findByPk(req.params.id);
      if (!todo) return res.status(404).json({ error: 'Not found' });

      todo.completed = !todo.completed;
      await todo.save();

      const todoWithCategory = await Todo.findByPk(todo.id, {
        include: [
          {
            model: Category,
            as: 'category',
            attributes: ['id', 'name', 'color']
          }
        ]
      });

      res.json(todoWithCategory);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};
