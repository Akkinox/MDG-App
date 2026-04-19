/**
 * Validar el formulario de contacto
 */
const validateContactForm = (req, res, next) => {
  const { name, email, phone, message } = req.body;

  // Validar que los campos requeridos existan
  if (!name || !email || !phone || !message) {
    return res.status(400).json({
      success: false,
      message: 'Por favor, completa todos los campos requeridos.',
      missing: {
        name: !name,
        email: !email,
        phone: !phone,
        message: !message
      }
    });
  }

  // Validar formato del email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Por favor, ingresa un email válido.'
    });
  }

  // Validar formato del teléfono
  const phoneRegex = /^[0-9+\s\-()]+$/;
  if (!phoneRegex.test(phone)) {
    return res.status(400).json({
      success: false,
      message: 'Por favor, ingresa un teléfono válido.'
    });
  }

  // Validar longitud del mensaje
  if (message.length < 10) {
    return res.status(400).json({
      success: false,
      message: 'El mensaje debe tener al menos 10 caracteres.'
    });
  }

  // Pasar al siguiente middleware
  next();
};

module.exports = {
  validateContactForm
};
