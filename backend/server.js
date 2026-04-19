const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:4200',
  credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Importar rutas
const emailRoutes = require('./routes/email');

// Usar rutas
app.use('/api', emailRoutes);

// Ruta de prueba
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend MDG está funcionando correctamente' });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════════════════════════════╗
  ║                  SERVIDOR BACKEND MDG                          ║
  ║            Ejecutándose en puerto ${PORT}                        ║
  ║                                                                ║
  ║  Ambiente: ${process.env.NODE_ENV}                                    ║
  ║  URL: http://localhost:${PORT}                                  ║
  ║  Health Check: http://localhost:${PORT}/health                  ║
  ║                                                                ║
  ║  NOTA: Configura las variables de .env antes de usar emails   ║
  ╚════════════════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
