const {Sequelize} = require('sequelize');

const sequelize = new Sequelize(
    'graficos',
    'root',
    'admin123',
    {
    host: 'localhost',
    port: 3306,
    dialect: 'mysql'
});

module.exports = sequelize;