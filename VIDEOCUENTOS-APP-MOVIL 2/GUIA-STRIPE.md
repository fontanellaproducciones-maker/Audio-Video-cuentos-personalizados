# 💳 GUÍA COMPLETA: Integración de Stripe para Pagos

## 📋 Resumen

Esta guía te enseñará a integrar pagos con tarjeta y PayPal usando Stripe en tu aplicación.

**Nota:** La app actual tiene todo preparado para Stripe, solo falta conectar con tu cuenta.

---

## 🚀 Paso 1: Crear Cuenta en Stripe

1. Ve a [https://stripe.com/es](https://stripe.com/es)
2. Click en **"Empezar ahora"**
3. Completa el registro con tu email
4. Verifica tu email
5. Completa tu perfil de empresa:
   - Nombre de la empresa: "Fontanella Producciones"
   - Tipo de negocio: "Servicios creativos"
   - País: España
   - URL del sitio web: (tu URL de Netlify)

### Verificación de Identidad

Stripe requerirá verificar tu identidad:
- DNI/NIE
- Información bancaria para recibir pagos
- Dirección fiscal

**Tiempo estimado:** 1-3 días para aprobación completa

---

## 🔑 Paso 2: Obtener Claves API

### En Modo Test (para probar)

1. En el dashboard de Stripe, asegúrate de estar en **"Modo de prueba"** (toggle arriba a la derecha)
2. Ve a **"Desarrolladores"** → **"Claves de API"**
3. Copia estas dos claves:
   - **Clave publicable**: `pk_test_...` (segura, va en el frontend)
   - **Clave secreta**: `sk_test_...` (NUNCA expongas en el frontend)

### En Modo Producción (cuando estés listo)

1. Activa tu cuenta completando la verificación
2. Cambia a **"Modo en vivo"**
3. Copia las claves de producción:
   - **Clave publicable**: `pk_live_...`
   - **Clave secreta**: `sk_live_...`

---

## ⚙️ Paso 3: Configurar Variables de Entorno

### En Netlify:

1. Ve a tu sitio en Netlify
2. **"Site configuration"** → **"Environment variables"**
3. Añade:
   ```
   VITE_STRIPE_PUBLIC_KEY = pk_test_TU_CLAVE_AQUI
   ```

**Importante:** La clave secreta NO va en el frontend. Necesitas un backend.

---

## 🛠️ Paso 4: Opciones de Implementación

Tienes 3 opciones para implementar Stripe:

### Opción A: Stripe Checkout (Más fácil) ⭐ RECOMENDADA

**Ventajas:**
- ✅ Stripe hostea la página de pago
- ✅ Gestión completa de seguridad por Stripe
- ✅ Más rápida de implementar
- ✅ Soporta PayPal automáticamente

**Desventajas:**
- ❌ Necesitas un backend simple
- ❌ Redirige fuera de tu sitio

### Opción B: Stripe Elements (Personalizada)

**Ventajas:**
- ✅ Formulario de pago en tu sitio
- ✅ Mayor control del diseño

**Desventajas:**
- ❌ Más complejo de implementar
- ❌ Necesitas gestionar más seguridad

### Opción C: Stripe Payment Links (Sin código)

**Ventajas:**
- ✅ Cero código necesario
- ✅ Creas links de pago en dashboard de Stripe

**Desventajas:**
- ❌ Menos personalizable
- ❌ No tan profesional

---

## 💻 Implementación: Stripe Checkout (Recomendada)

### Backend: Netlify Functions (Serverless)

Netlify permite crear funciones serverless gratis. Perfecto para Stripe.

#### 1. Instalar dependencia de Stripe

```bash
npm install stripe
```

#### 2. Crear carpeta para funciones

```bash
mkdir netlify/functions
```

#### 3. Crear función para crear sesión de Stripe

Crea archivo `netlify/functions/create-checkout.js`:

```javascript
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event) => {
  // Solo permitir POST
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { priceId, packageName, price } = JSON.parse(event.body);

    // Crear sesión de Stripe Checkout
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: packageName,
              description: 'Videocuento personalizado - Fontanella Producciones',
            },
            unit_amount: price * 100, // Stripe usa centavos
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.URL}/exito?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.URL}/pago?canceled=true`,
      metadata: {
        package: packageName,
      },
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ sessionId: session.id }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
```

#### 4. Añadir variable de entorno secreta en Netlify

En Netlify → Environment variables:
```
STRIPE_SECRET_KEY = sk_test_TU_CLAVE_SECRETA
```

#### 5. Actualizar código del frontend

En `src/App.jsx`, modifica la función `handleStripePayment`:

```javascript
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const handleStripePayment = async () => {
  const selectedPackage = paquetes.find(p => p.id === paqueteSeleccionado);
  
  try {
    // Llamar a tu función de Netlify
    const response = await fetch('/.netlify/functions/create-checkout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        packageName: selectedPackage.nombre,
        price: selectedPackage.precio,
      }),
    });

    const { sessionId } = await response.json();
    
    // Redirigir a Stripe Checkout
    const stripe = await stripePromise;
    const { error } = await stripe.redirectToCheckout({ sessionId });

    if (error) {
      console.error('Error:', error);
      alert('Hubo un error al procesar el pago. Inténtalo de nuevo.');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Hubo un error. Por favor, contacta por WhatsApp.');
  }
};
```

#### 6. Crear páginas de éxito y cancelación

Añade estas páginas en `src/App.jsx`:

```javascript
const PaginaExito = () => (
  <div className="min-h-screen bg-green-50 flex items-center justify-center py-20">
    <div className="max-w-2xl mx-auto px-4 text-center">
      <div className="bg-white rounded-3xl p-12 shadow-2xl">
        <div className="text-6xl mb-6">✅</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          ¡Pago Completado!
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Hemos recibido tu pago correctamente. Te enviaremos un email de confirmación 
          en los próximos minutos.
        </p>
        <p className="text-lg text-gray-700 mb-8">
          Empezaremos a crear tu videocuento de inmediato. Te contactaremos en las 
          próximas 24 horas para confirmar todos los detalles.
        </p>
        <button
          onClick={() => navegarA('home')}
          className="bg-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-700 transition-all"
        >
          Volver al Inicio
        </button>
      </div>
    </div>
  </div>
);
```

#### 7. Actualizar netlify.toml

Añade configuración para las funciones:

```toml
[build]
  command = "npm run build"
  publish = "dist"
  functions = "netlify/functions"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## 🧪 Probar Pagos (Modo Test)

### Tarjetas de Prueba de Stripe:

**Pago exitoso:**
- Número: `4242 4242 4242 4242`
- Fecha: Cualquier fecha futura
- CVC: Cualquier 3 dígitos
- Código postal: Cualquier código

**Pago rechazado:**
- Número: `4000 0000 0000 0002`

**Requiere autenticación 3D:**
- Número: `4000 0025 0000 3155`

Prueba estos casos antes de activar en producción.

---

## 🚀 Paso 5: Activar en Producción

1. **Completa verificación de Stripe** (1-3 días)
2. **Cambia a modo en vivo** en Stripe
3. **Actualiza variables de entorno** en Netlify con claves de producción:
   ```
   VITE_STRIPE_PUBLIC_KEY = pk_live_...
   STRIPE_SECRET_KEY = sk_live_...
   ```
4. **Haz un deploy** nuevo en Netlify
5. **Prueba con tu propia tarjeta** (0.50€ de prueba)

---

## 📧 Configurar Webhooks (Avanzado)

Los webhooks te permiten recibir notificaciones cuando ocurren eventos (pago completado, reembolso, etc.)

### 1. En Stripe Dashboard:

1. Ve a **"Desarrolladores"** → **"Webhooks"**
2. Click en **"Añadir endpoint"**
3. URL: `https://tu-sitio.netlify.app/.netlify/functions/stripe-webhook`
4. Selecciona eventos:
   - `checkout.session.completed`
   - `payment_intent.succeeded`

### 2. Crear función webhook

`netlify/functions/stripe-webhook.js`:

```javascript
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event) => {
  const sig = event.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  try {
    const stripeEvent = stripe.webhooks.constructEvent(
      event.body,
      sig,
      webhookSecret
    );

    // Manejar diferentes tipos de eventos
    switch (stripeEvent.type) {
      case 'checkout.session.completed':
        const session = stripeEvent.data.object;
        
        // Aquí puedes:
        // - Enviar email de confirmación
        // - Guardar pedido en base de datos
        // - Notificar por WhatsApp
        
        console.log('Pago completado:', session);
        break;
      
      default:
        console.log(`Evento no manejado: ${stripeEvent.type}`);
    }

    return { statusCode: 200, body: JSON.stringify({ received: true }) };
  } catch (error) {
    console.error('Error webhook:', error);
    return { statusCode: 400, body: `Webhook Error: ${error.message}` };
  }
};
```

---

## 💰 Comisiones de Stripe

**Tarjetas europeas:** 1.5% + 0.25€ por transacción
**Tarjetas no europeas:** 2.9% + 0.25€
**Sin cuotas mensuales**

Ejemplo con paquete de 90€:
- Cobras: 90€
- Stripe cobra: 1.60€ (1.5% + 0.25€)
- Recibes: 88.40€

---

## 📱 Añadir PayPal

Buena noticia: **Stripe Checkout ya soporta PayPal!**

Solo necesitas:
1. En Stripe Dashboard → **"Configuración"** → **"Métodos de pago"**
2. Activa **"PayPal"**
3. Stripe se encarga del resto automáticamente

Los clientes verán ambas opciones (tarjeta y PayPal) en el checkout.

---

## 🔒 Seguridad

### Buenas prácticas:

✅ **Nunca** expongas tu `STRIPE_SECRET_KEY` en el frontend
✅ Usa HTTPS (Netlify lo proporciona gratis)
✅ Valida montos en el backend
✅ Usa webhooks para confirmar pagos
✅ Guarda registros de transacciones

---

## 🆘 Solución de Problemas

### "Invalid API Key"

- Verifica que copiaste la clave correctamente
- Asegúrate de usar `pk_test_` para frontend y `sk_test_` para backend
- Comprueba que las variables de entorno estén correctas en Netlify

### "No such checkout session"

- El sessionId puede haber expirado (24h)
- Verifica que la URL de success/cancel sea correcta

### "Payment failed"

- En modo test, usa tarjetas de prueba de Stripe
- En producción, puede ser un problema con la tarjeta del cliente

---

## 📞 Soporte

- **Documentación Stripe:** [https://stripe.com/docs](https://stripe.com/docs)
- **Soporte Stripe:** Chat en vivo en dashboard
- **Comunidad:** [https://github.com/stripe](https://github.com/stripe)

---

## ✅ Checklist Final

Antes de activar en producción:

- [ ] Cuenta de Stripe verificada
- [ ] Probado con tarjetas de test
- [ ] Variables de entorno configuradas en Netlify
- [ ] Función serverless funcionando
- [ ] Página de éxito creada
- [ ] Página de cancelación creada
- [ ] Webhooks configurados (opcional pero recomendado)
- [ ] Probado flujo completo de pago
- [ ] Cambiado a claves de producción
- [ ] Prueba con pago real de 0.50€

---

¡Con esto tendrás pagos con tarjeta y PayPal funcionando profesionalmente! 🎉
