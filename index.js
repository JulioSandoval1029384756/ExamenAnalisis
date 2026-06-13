const express = require('express');
const app = express();

const PORT = process.env.PORT || 10000;

app.get('/', (req, res) => {
    res.json({
        ok: true,
        mensaje: "¡Proyecto base listo para el examen!",
        alumno: "Juli Sandoval", 
        estado: "Listo para Render"
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo con éxito en el puerto ${PORT}`);
});