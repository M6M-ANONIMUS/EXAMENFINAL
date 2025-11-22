// Controllers/vehiculo58.controller.js

const Terreno = require('../Models/vehiculo58');

// Renderiza la vista principal (listado y formulario)
exports.list = async (req, res) => {
    try {
        const terrenos = await Terreno.MostrarTodos();
        // Renderizamos la vista vehiculo58.ejs, pasando los datos obtenidos
        res.render('vehiculo58', { 
            title: 'Venta de Terrenos (XX=58)', 
            data: terrenos,
            editData: null // No hay datos de edición inicialmente
        }); 
    } catch (error) {
        console.error("Error al listar:", error);
        res.status(500).send("Error interno del servidor.");
    }
};

// Guarda un nuevo registro
exports.save = async (req, res) => {
    try {
        await Terreno.Guardar(req.body);
        res.redirect('/terrenos'); // Redirige de vuelta al listado
    } catch (error) {
        console.error("Error al guardar:", error);
        res.status(500).send("Error al guardar el terreno.");
    }
};

// Muestra el formulario con los datos cargados para edición
exports.edit = async (req, res) => {
    try {
        const id = req.params.id;
        const editTerreno = await Terreno.MostrarUno(id);
        const terrenos = await Terreno.MostrarTodos(); // Para mantener la tabla en la misma vista

        res.render('vehiculo58', {
            title: 'Editar Terreno (XX=58)',
            data: terrenos,
            editData: editTerreno // Enviamos los datos del registro a editar
        });
    } catch (error) {
        console.error("Error al cargar para edición:", error);
        res.status(500).send("Error al cargar los datos para editar.");
    }
};

// Actualiza el registro
exports.update = async (req, res) => {
    try {
        const id = req.params.id;
        // Excluir el ID_TERRENO del cuerpo para evitar problemas con el UPDATE
        const { ID_TERRENO, ...data } = req.body; 
        
        await Terreno.Modificar(id, data);
        res.redirect('/terrenos');
    } catch (error) {
        console.error("Error al modificar:", error);
        res.status(500).send("Error al modificar el terreno.");
    }
};

// Elimina un registro
exports.delete = async (req, res) => {
    try {
        const id = req.params.id;
        await Terreno.Eliminar(id);
        res.redirect('/terrenos');
    } catch (error) {
        console.error("Error al eliminar:", error);
        res.status(500).send("Error al eliminar el terreno.");
    }
};