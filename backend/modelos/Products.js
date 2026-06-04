const { DataTypes } = require('sequelize');
const sequelize = require('../conexion/db');

const Products = sequelize.define('products', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
    },
    valueCurrency: {
        type: DataTypes.STRING,
    },
    value: {
        type: DataTypes.FLOAT,
    },
    lineCode: {
        type: DataTypes.STRING,
    }
}, {
    tableName: 'product',
    timestamps: false
});

module.exports = Products;
