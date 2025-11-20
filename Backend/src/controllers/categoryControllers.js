const { Category } = require('../models'); 

module.exports = {
  async getAll(req, res) {
    try {
      const categories = await Category.findAll({
        order: [['id', 'ASC']],
      });
      res.json(categories);
    } catch (error) {
      console.error('Error fetching categories:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  },

  async create(req, res) {
    try {
      const { name, color } = req.body;

      if (!name) {
        return res.status(400).json({ message: 'Name is required' });
      }

      const newCategory = await Category.create({ name, color });
      res.status(201).json(newCategory);
    } catch (error) {
      console.error('Error creating category:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const { name, color } = req.body;

      const category = await Category.findByPk(id);
      if (!category) {
        return res.status(404).json({ message: 'Category not found' });
      }

      category.name = name ?? category.name;
      category.color = color ?? category.color;

      await category.save();
      res.json(category);
    } catch (error) {
      console.error('Error updating category:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  },

  async remove(req, res) {
    try {
      const { id } = req.params;

      const category = await Category.findByPk(id);
      if (!category) {
        return res.status(404).json({ message: 'Category not found' });
      }

      await category.destroy();
      res.json({ message: 'Category deleted successfully' });
    } catch (error) {
      console.error('Error deleting category:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  },
};