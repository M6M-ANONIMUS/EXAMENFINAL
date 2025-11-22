// Models/vehiculo58.js

const db = require('./mysql');

// Nombre de la tabla
const TABLE = 'terreno'; 

// Función para obtener todos los terrenos
async function MostrarTodos() {
    const sql = `
        SELECT ID_TERRENO, DESCRIPCION, AREA, PRECIO, MODELO_58, MARCA_58, CANTIDAD_58 
        FROM ${TABLE}`;
    return await db.query(sql);
}

// Función para guardar un nuevo terreno
async function Guardar(data) {
    const sql = `
        INSERT INTO ${TABLE} SET ?`;
    return await db.query(sql, data);
}

// Función para obtener un solo terreno por ID
async function MostrarUno(id) {
    const sql = `
        SELECT ID_TERRENO, DESCRIPCION, AREA, PRECIO, MODELO_58, MARCA_58, CANTIDAD_58 
        FROM ${TABLE} 
        WHERE ID_TERRENO = ?`;
    const result = await db.query(sql, id);
    return result[0]; // Retorna el primer resultado
}

// Función para modificar un terreno existente
async function Modificar(id, data) {
    const sql = `
        UPDATE ${TABLE} SET ? WHERE ID_TERRENO = ?`;
    // El orden de los argumentos es crucial: data primero, luego el ID
    return await db.query(sql, [data, id]); 
}

// Función para eliminar un terreno
async function Eliminar(id) {
    const sql = `
        DELETE FROM ${TABLE} WHERE ID_TERRENO = ?`;
    return await db.query(sql, id);
}

module.exports = {
    MostrarTodos,
    Guardar,
    MostrarUno,
    Modificar,
    Eliminar
};