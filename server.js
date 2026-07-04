const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// 1. Servir los archivos estáticos (como el CSS) desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// 2. Crear la ruta principal para enviar el archivo 'index.html' que está en 'views'
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo con éxito en: http://localhost:${PORT}`);
});