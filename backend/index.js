const express = require('express');
const cors = require('cors');
const ProductsModel = require('./modelos/Products');
const sequelize = require('./conexion/db');

const app = express();

app.use(cors());
app.use(express.json());

// Promedio de valor por moneda
app.get('/avg-value-currency', async (req, res) => {
    try {
        const result = await ProductsModel.findAll({
            attributes: ['valueCurrency',
                [sequelize.fn('AVG', sequelize.col('value')), 'promedio']],
            group: ['valueCurrency'],
        });

        if (result.length > 0) {
            res.status(200).json({
                message: 'Promedio de valor por moneda',
                data: result
            });
        } else {
            res.status(400).json({
                message: 'No se encontraron datos',
                data: []
            });
        }
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener el promedio de valor por moneda',
            error: error.message
        });
    }
});

// Promedio y cantidad de productos por lineCode
app.get('/avg-count-by-line-code', async (req, res) => {
    try {
        const result = await ProductsModel.findAll({
            attributes: [
                'lineCode',
                [sequelize.fn('AVG', sequelize.col('value')), 'promedio_valor'],
                [sequelize.fn('COUNT', sequelize.col('*')), 'cantidad_productos'],
            ],
            group: ['lineCode'],
        });
        if (result.length > 0) {
            res.status(200).json({
                message: 'Promedio y cantidad de productos por lineCode',
                data: result
            });
        } else {
            res.status(400).json({
                message: 'No se encontraron datos',
                data: []
            });
        }
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener promedio y cantidad por lineCode',
            error: error.message
        });
    }
});

// Cantidad de productos por tipo de moneda
app.get('/count-by-value-currency', async (req, res) => {
    try {
        const result = await ProductsModel.findAll({
            attributes: ['valueCurrency',
                [sequelize.fn('COUNT', sequelize.col('*')), 'cantidad']],
            group: ['valueCurrency'],
        });

        if (result.length > 0) {
            res.status(200).json({
                message: 'Cantidad de productos por tipo de moneda',
                data: result
            });
        } else {
            res.status(400).json({
                message: 'No se encontraron datos',
                data: []
            });
        }
    } catch (error) {
        res.status(500).json({
            message: 'Error al contar productos por moneda',
            error: error.message
        });
    }
});

const server = app.listen(5000, () => {
    console.log('Servidor corriendo en el puerto 5000');
});

server.on('error', (err) => {
    console.error('Error en el servidor:', err);
});

process.on('uncaughtException', (err) => {
    console.error('Excepción no capturada:', err);
});

process.on('unhandledRejection', (err) => {
    console.error('Rechazo no manejado:', err);
});

