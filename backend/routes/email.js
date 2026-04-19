const express = require('express');
const router = express.Router();
const emailController = require('../controllers/emailController');
const { validateContactForm } = require('../utils/validators');

// Ruta para enviar emails de contacto
router.post('/send-email', validateContactForm, emailController.sendContactEmail);

// Ruta de prueba
router.get('/test', (req, res) => {
  res.json({ message: 'API de emails está funcionando correctamente' });
});

module.exports = router;
