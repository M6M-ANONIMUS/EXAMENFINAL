const express = require('express');
const bodyParser = require('body-parser');
// Importar las rutas de los terrenos
const vehiculo58Routes = require('./Routes/vehiculo58.router'); 

const app = express();
const port = 3000;

// Configurar EJS como motor de plantillas
app.set('view engine', 'ejs');
app.set('views', './Views'); // Establece la ubicación de la carpeta Views

// Configurar body-parser para procesar formularios
app.use(bodyParser.urlencoded({ extended: true }));

// Usar las rutas
app.use('/', vehiculo58Routes); // Montamos todas las rutas definidas en el router

// Ruta de inicio simple
app.get('/', (req, res) => {
    res.render('Index', { title: 'Inicio del Proyecto ExamenFinal' });
});

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});