// Función para enviar emails de notificación
// Esta función se ejecuta en el servidor de Netlify

exports.handler = async (event) => {
  // Solo permitir POST
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { tipo, datos } = JSON.parse(event.body);

    // Email configuración (usando SendGrid, Mailgun o similar)
    // Por ahora, solo logueamos - tú añades tu servicio de email preferido
    
    console.log('📧 Nueva notificación:', tipo);
    console.log('Datos:', datos);

    // OPCIÓN 1: Usar SendGrid
    // const sgMail = require('@sendgrid/mail');
    // sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    // await sgMail.send({
    //   to: 'fontanellaproducciones@gmail.com',
    //   from: 'noreply@tudominio.com',
    //   subject: `Nuevo ${tipo}`,
    //   html: generarHTMLEmail(tipo, datos)
    // });

    // OPCIÓN 2: Usar servicio SMTP
    // const nodemailer = require('nodemailer');
    // ...

    // OPCIÓN 3: Webhook a Zapier/Make
    if (process.env.ZAPIER_WEBHOOK_URL) {
      await fetch(process.env.ZAPIER_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tipo, datos, timestamp: new Date().toISOString() })
      });
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ 
        success: true, 
        message: 'Notificación enviada correctamente' 
      })
    };

  } catch (error) {
    console.error('Error enviando notificación:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        success: false, 
        error: error.message 
      })
    };
  }
};

// Función auxiliar para generar HTML del email
function generarHTMLEmail(tipo, datos) {
  if (tipo === 'pedido') {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #9333ea;">🎬 Nuevo Pedido de Videocuento</h2>
        <div style="background: #f3f4f6; padding: 20px; border-radius: 10px;">
          <p><strong>Paquete:</strong> ${datos.paquete}</p>
          <p><strong>Precio:</strong> ${datos.precio}€</p>
          <p><strong>Método de pago:</strong> ${datos.metodoPago}</p>
          <p><strong>Cliente:</strong> ${datos.nombreCliente || 'Ver en formulario'}</p>
          <p><strong>Fecha:</strong> ${new Date().toLocaleString('es-ES')}</p>
        </div>
        <p style="margin-top: 20px;">
          Revisa el formulario completo para ver todos los detalles del pedido.
        </p>
      </div>
    `;
  }
  
  if (tipo === 'consulta') {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #9333ea;">💬 Nueva Consulta</h2>
        <div style="background: #f3f4f6; padding: 20px; border-radius: 10px;">
          <p><strong>Mensaje:</strong> ${datos.mensaje}</p>
          <p><strong>Página:</strong> ${datos.pagina}</p>
          <p><strong>Fecha:</strong> ${new Date().toLocaleString('es-ES')}</p>
        </div>
      </div>
    `;
  }
  
  return `<p>Nueva notificación: ${tipo}</p>`;
}
