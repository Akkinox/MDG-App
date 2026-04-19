const nodemailer = require('nodemailer');
require('dotenv').config();

// Configurar el transporter de Nodemailer
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

/**
 * Enviar email de contacto
 */
exports.sendContactEmail = async (req, res) => {
  try {
    const { name, email, phone, company, message } = req.body;

    // Plantilla HTML del email
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              background-color: #f5f5f5;
              padding: 20px;
              border-radius: 8px;
            }
            .header {
              background-color: #003d82;
              color: white;
              padding: 20px;
              border-radius: 8px 8px 0 0;
              text-align: center;
            }
            .header h1 {
              margin: 0;
              font-size: 24px;
            }
            .content {
              background-color: white;
              padding: 20px;
              margin-top: 10px;
              border-radius: 8px;
            }
            .field {
              margin-bottom: 15px;
            }
            .field label {
              font-weight: bold;
              color: #003d82;
              display: block;
              margin-bottom: 5px;
            }
            .field p {
              margin: 0;
              padding: 8px;
              background-color: #f9f9f9;
              border-left: 3px solid #003d82;
              padding-left: 12px;
            }
            .footer {
              background-color: #f0f0f0;
              padding: 15px;
              text-align: center;
              font-size: 12px;
              color: #666;
              border-radius: 0 0 8px 8px;
              margin-top: 10px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Nuevo Mensaje de Contacto</h1>
            </div>
            <div class="content">
              <div class="field">
                <label>Nombre:</label>
                <p>${name}</p>
              </div>
              <div class="field">
                <label>Email:</label>
                <p><a href="mailto:${email}">${email}</a></p>
              </div>
              <div class="field">
                <label>Teléfono:</label>
                <p>${phone}</p>
              </div>
              ${company ? `<div class="field">
                <label>Empresa:</label>
                <p>${company}</p>
              </div>` : ''}
              <div class="field">
                <label>Mensaje:</label>
                <p>${message.replace(/\n/g, '<br>')}</p>
              </div>
            </div>
            <div class="footer">
              <p>Este es un mensaje automático de tu sitio web de contacto.</p>
              <p>&copy; 2026 MDG - Servicios de Limpieza</p>
            </div>
          </div>
        </body>
      </html>
    `;

    // Email para el administrador
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_USER,
      subject: `Nuevo contacto de ${name} - MDG`,
      html: htmlContent,
      replyTo: email
    });

    // Email de confirmación al usuario
    const confirmationHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              background-color: #f5f5f5;
              padding: 20px;
              border-radius: 8px;
            }
            .header {
              background-color: #003d82;
              color: white;
              padding: 20px;
              border-radius: 8px 8px 0 0;
              text-align: center;
            }
            .content {
              background-color: white;
              padding: 20px;
              margin-top: 10px;
              border-radius: 8px;
            }
            .footer {
              background-color: #f0f0f0;
              padding: 15px;
              text-align: center;
              font-size: 12px;
              color: #666;
              border-radius: 0 0 8px 8px;
              margin-top: 10px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>¡Gracias por tu mensaje!</h1>
            </div>
            <div class="content">
              <p>Hola <strong>${name}</strong>,</p>
              <p>Hemos recibido tu mensaje correctamente. Nuestro equipo se pondrá en contacto contigo lo antes posible.</p>
              <p>Datos del contacto:</p>
              <ul>
                <li><strong>Email:</strong> ${email}</li>
                <li><strong>Teléfono:</strong> ${phone}</li>
              </ul>
              <p>Gracias por confiar en MDG.</p>
            </div>
            <div class="footer">
              <p>&copy; 2026 MDG - Servicios de Limpieza</p>
            </div>
          </div>
        </body>
      </html>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Confirmación de tu mensaje - MDG',
      html: confirmationHtml
    });

    res.status(200).json({
      success: true,
      message: 'Email enviado correctamente. Nos contactaremos pronto.'
    });

  } catch (error) {
    console.error('Error al enviar email:', error);
    res.status(500).json({
      success: false,
      message: 'Error al enviar el email. Por favor, intenta nuevamente.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
