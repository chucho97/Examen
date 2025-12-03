const express = require('express');
const app = express();

// Array de animales
const animales = ['Perro', 'Gato', 'Pájaro', 'Pez'];

// Endpoint GET que devuelve solo los nombres
app.get('/animales', (req, res) => {
  res.json(animales);
});

// Inicia el servidor en el puerto 3000
app.listen(3000, () => console.log('Servidor en http://localhost:3000'));