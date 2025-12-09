# 📧 GUÍA: Configurar Notificaciones por Email

## 🎯 Objetivo

Que recibas un email automático cuando:
- ✅ Un cliente complete el formulario (ya lo tienes)
- ✅ Un cliente confirme un pedido
- ✅ Un cliente elija método de pago
- ✅ Cualquier otra consulta

---

## 🚀 3 Opciones para Recibir Emails

### Opción 1: Zapier (LA MÁS FÁCIL) ⭐ RECOMENDADA

**Por qué es la mejor:**
- ✅ Sin código
- ✅ Configuración en 5 minutos
- ✅ Gratis hasta 100 emails/mes
- ✅ Puede enviar a tu email, WhatsApp, Slack, etc.

**Cómo configurar:**

1. **Crea cuenta en Zapier** (gratis)
   - Ve a https://zapier.com
   - Regístrate con tu email

2. **Crea un Zap:**
   - Click en "Create Zap"
   - Trigger: "Webhooks by Zapier" → "Catch Hook"
   - Zapier te dará una URL webhook
   - Copia esa URL (la necesitarás)

3. **Acción: Enviar Email**
   - Click en "+" para añadir acción
   - Busca "Email by Zapier"
   - Elige "Send Outbound Email"
   - Configura:
     - To: fontanellaproducciones@gmail.com
     - Subject: "Nuevo pedido de videocuento"
     - Body: Personaliza con los datos que recibes

4. **Añade la URL webhook en Netlify:**
   - Ve a tu sitio en Netlify
   - Site configuration → Environment variables
   - Añade:
     ```
     ZAPIER_WEBHOOK_URL = https://hooks.zapier.com/hooks/catch/XXXXX/XXXXX/
     ```

5. **¡Listo!** Cada vez que alguien haga un pedido, recibirás email

---

### Opción 2: Netlify Forms (SIMPLE Y DIRECTO)

**Ventaja:** Ya está integrado en Netlify, cero configuración adicional

**Cómo funcionar:**

Tu formulario ya está configurado para enviar a tu email. Para que otros eventos también envíen emails:

1. **En tu código, donde ocurre el evento** (ej: confirmar pago):

```javascript
// Cuando el usuario confirma pedido
const enviarNotificacion = async (datos) => {
  await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      'form-name': 'notificacion-pedido',
      'paquete': datos.paquete,
      'precio': datos.precio,
      'metodo-pago': datos.metodoPago
    }).toString()
  });
};
```

2. **Añade un formulario oculto en el HTML:**

```html
<!-- En index.html, dentro del body -->
<form name="notificacion-pedido" netlify hidden>
  <input type="text" name="paquete" />
  <input type="text" name="precio" />
  <input type="text" name="metodo-pago" />
</form>
```

3. **Netlify enviará automáticamente emails** a tu cuenta cuando se envíen estos formularios.

---

### Opción 3: EmailJS (GRATIS Y DIRECTO)

**Ventaja:** Envío directo desde el navegador, sin backend

**Cómo configurar:**

1. **Crea cuenta en EmailJS** (gratis hasta 200 emails/mes)
   - Ve a https://www.emailjs.com
   - Regístrate

2. **Conecta tu Gmail:**
   - En EmailJS dashboard → Email Services
   - Add New Service → Gmail
   - Autoriza tu cuenta fontanellaproducciones@gmail.com

3. **Crea una plantilla de email:**
   - Email Templates → Create New Template
   - Asunto: "Nuevo pedido - {{paquete}}"
   - Contenido:
     ```
     Nuevo pedido recibido:
     
     Paquete: {{paquete}}
     Precio: {{precio}}€
     Método de pago: {{metodoPago}}
     Fecha: {{fecha}}
     
     Revisa el formulario para más detalles.
     ```

4. **Instala EmailJS en tu proyecto:**

```bash
npm install @emailjs/browser
```

5. **Añade el código en App.jsx:**

```javascript
import emailjs from '@emailjs/browser';

// Inicializar EmailJS (pon tu USER_ID)
emailjs.init("TU_USER_ID");

// Cuando confirme pedido
const enviarNotificacion = (paquete, precio, metodoPago) => {
  emailjs.send(
    'TU_SERVICE_ID',  // De EmailJS
    'TU_TEMPLATE_ID', // De EmailJS
    {
      paquete: paquete,
      precio: precio,
      metodoPago: metodoPago,
      fecha: new Date().toLocaleString('es-ES')
    }
  ).then(
    () => console.log('Email enviado!'),
    (error) => console.log('Error:', error)
  );
};
```

6. **Configura las credenciales:**
   - En Netlify → Environment variables:
     ```
     VITE_EMAILJS_SERVICE_ID = tu_service_id
     VITE_EMAILJS_TEMPLATE_ID = tu_template_id
     VITE_EMAILJS_USER_ID = tu_user_id
     ```

---

## 🎯 MI RECOMENDACIÓN

### Para empezar rápido: **Opción 1 (Zapier)**

**Ventajas:**
- ✅ 5 minutos de configuración
- ✅ Sin tocar código
- ✅ Muy flexible
- ✅ Puede enviar también a WhatsApp, Slack, etc.

**Pasos específicos para ti:**

1. Zapier webhook URL
2. Añadir URL en Netlify variables
3. Ya está - cada pedido te llega por email

---

## 📋 Qué notificaciones configurar

### Email 1: Pedido confirmado ✅
**Cuándo:** Cliente selecciona paquete y método de pago
**Info:** Paquete, precio, método de pago, timestamp

### Email 2: Formulario completado ✅
**Cuándo:** Cliente envía formulario
**Info:** Ya lo tienes configurado

### Email 3: Consulta/Pregunta
**Cuándo:** Futura funcionalidad - si añades chat o formulario de contacto

---

## 🔧 Código para añadir en App.jsx

Busca la función `handleStripePayment` y al final añade:

```javascript
// Notificar por email
const notificarPedido = async () => {
  try {
    await fetch('/.netlify/functions/enviar-notificacion', {
      method: 'POST',
      body: JSON.stringify({
        tipo: 'pedido',
        datos: {
          paquete: paquetes.find(p => p.id === paqueteSeleccionado).nombre,
          precio: paquetes.find(p => p.id === paqueteSeleccionado).precio,
          metodoPago: metodoPago === 'stripe' ? 'Tarjeta/PayPal' : 'Bizum/Transferencia'
        }
      })
    });
  } catch (error) {
    console.log('Error notificación:', error);
  }
};

// Llamar después de confirmar pedido
notificarPedido();
```

---

## ✅ Checklist de configuración

- [ ] Elegir método (Zapier recomendado)
- [ ] Crear cuenta en servicio elegido
- [ ] Configurar plantilla de email
- [ ] Obtener credenciales/webhook
- [ ] Añadir en Netlify Environment Variables
- [ ] Probar con pedido de prueba
- [ ] Verificar que llegue email a fontanellaproducciones@gmail.com

---

## 🆘 Solución de problemas

**No llegan los emails:**
- Revisa spam/promociones en Gmail
- Verifica que las credenciales estén correctas
- Revisa logs de Netlify (Functions → Ver logs)

**Emails llegan con retraso:**
- Normal en cuentas gratuitas (hasta 5 min)
- Si es crítico, usa plan de pago

**Error al enviar:**
- Revisa consola del navegador (F12)
- Verifica que la función de Netlify esté desplegada

---

## 📱 BONUS: Notificaciones por WhatsApp

Si también quieres recibir notificaciones por WhatsApp:

**Con Zapier:**
1. En tu Zap, añade acción "Send Message in WhatsApp"
2. Conecta tu número
3. Define el mensaje
4. ¡Listo! Recibes WhatsApp + Email

**Alternativa: Twilio**
- Más complejo pero más profesional
- Puede enviar SMS también
- Guía en: https://www.twilio.com/docs/whatsapp

---

## 💰 Costos

- **Zapier:** Gratis (100 tareas/mes) - $19.99/mes para más
- **EmailJS:** Gratis (200 emails/mes) - $9/mes para más
- **Netlify Forms:** Gratis (100 envíos/mes) - incluido
- **Twilio WhatsApp:** $0.005 por mensaje

Para empezar, todo es **GRATIS** ✅

---

¿Quieres que te ayude a configurar Zapier específicamente?
