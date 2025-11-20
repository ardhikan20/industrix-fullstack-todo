const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { sequelize } = require("./models");  
const todoRoutes = require("./routes/todoRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoutes);
app.use("/api/categories", categoryRoutes);

sequelize.sync().then(() => {
    console.log("Database connected.");
    app.listen(process.env.PORT, () => {
        console.log(`Server running on port ${process.env.PORT}`);
    });
}).catch(err => {
    console.log("Error connecting DB:", err);
});
