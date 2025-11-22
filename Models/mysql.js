// Models/mysql.js

const mysql = require('mysql');
const config = require('../db_config.json');

const connection = mysql.createConnection(config);

connection.connect((err) => {
    if (err) {
        console.error('Error conectando a la BD: ' + err.stack);
        return;
    }
    console.log('Conexión exitosa a la BD con ID: ' + connection.threadId);
});

// Exportar una función para realizar consultas SQL
module.exports.query = (sql, args) => {
    return new Promise((resolve, reject) => {
        connection.query(sql, args, (err, rows) => {
            if (err) {
                console.error('Error en la consulta:', err.message);
                return reject(err);
            }
            resolve(rows);
        });
    });
};