const { Sequelize } = require("sequelize");
const CategoryModel = require("./category");
const TodoModel = require("./todo");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,  
    dialect: "postgres",
    logging: false,
  }
);

const Category = CategoryModel(sequelize);
const Todo = TodoModel(sequelize);


Category.hasMany(Todo, { 
  foreignKey: "category_id",
  as: 'todos' 
});

Todo.belongsTo(Category, { 
  foreignKey: "category_id", 
  as: 'category'  
});

module.exports = {
  sequelize,
  Category,
  Todo,
};