// controllers/emailController.js
const { sendEmail } = require('../services/emailService');

const sendCustomEmail = async (req, res) => {
  const { to, subject, text, html } = req.body;

  // Validaciones
  if (!to || !subject) {
    return res.status(400).json({ 
      error: 'Los campos "to" y "subject" son requeridos' 
    });
  }

  if (!text && !html) {
    return res.status(400).json({ 
      error: 'Debes proporcionar al menos "text" o "html"' 
    });
  }

  try {
    const result = await sendEmail({ to, subject, text, html });
    res.status(200).json({
      message: 'Correo enviado exitosamente',
      messageId: result.messageId,
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Error al enviar el correo. Verifica las credenciales.' 
    });
  }
};

module.exports = { sendCustomEmail };