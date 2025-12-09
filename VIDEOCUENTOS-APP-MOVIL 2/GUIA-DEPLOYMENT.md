# 📘 GUÍA PASO A PASO: Subir tu Aplicación a Netlify

## 🎯 Opción 1: Despliegue desde GitHub (Recomendado)

### Paso 1: Preparar tu repositorio de GitHub

1. **Ve a GitHub.com** y haz login
2. **Crea un nuevo repositorio:**
   - Click en el botón "+" arriba a la derecha
   - Selecciona "New repository"
   - Nombre: `videocuentos-fontanella` (o el que prefieras)
   - Descripción: "Aplicación web para videocuentos personalizados"
   - Selecciona "Public" (o Private si prefieres)
   - NO marques "Initialize with README" (ya tienes uno)
   - Click en "Create repository"

### Paso 2: Subir tu código a GitHub

Abre la terminal en la carpeta del proyecto y ejecuta:

```bash
# Inicializar git (si no está ya inicializado)
git init

# Añadir todos los archivos
git add .

# Hacer el primer commit
git commit -m "Initial commit - Videocuentos app"

# Conectar con tu repositorio (reemplaza con tu URL)
git remote add origin https://github.com/TU-USUARIO/videocuentos-fontanella.git

# Subir el código
git branch -M main
git push -u origin main
```

**Nota:** Reemplaza `TU-USUARIO` con tu nombre de usuario de GitHub

### Paso 3: Conectar GitHub con Netlify

1. **Ve a [Netlify](https://app.netlify.com)**
2. Haz login (o crea cuenta gratis si no tienes)
3. Click en **"Add new site"** → **"Import an existing project"**
4. Selecciona **"Deploy with GitHub"**
5. **Autoriza Netlify** a acceder a tus repositorios de GitHub
6. **Selecciona tu repositorio** `videocuentos-fontanella`

### Paso 4: Configurar el despliegue

Netlify detectará automáticamente la configuración gracias al archivo `netlify.toml`.

Verifica que los valores son:
- **Build command:** `npm run build`
- **Publish directory:** `dist`

Click en **"Deploy site"**

### Paso 5: ¡Espera y listo!

- Netlify construirá tu aplicación (tarda 2-5 minutos)
- Te dará una URL temporal tipo: `https://random-name-123.netlify.app`
- ¡Tu aplicación estará en línea!

### Paso 6: Personalizar tu dominio (Opcional)

1. En Netlify, ve a **"Domain settings"**
2. Click en **"Options"** → **"Edit site name"**
3. Cambia el nombre a algo como: `videocuentos-fontanella`
4. Tu nueva URL será: `https://videocuentos-fontanella.netlify.app`

O si tienes dominio propio:
1. Click en **"Add custom domain"**
2. Sigue las instrucciones para conectar tu dominio

---

## 🎯 Opción 2: Despliegue Manual (Drag & Drop)

### Paso 1: Construir la aplicación localmente

```bash
# En la carpeta del proyecto, ejecuta:
npm install
npm run build
```

Esto creará una carpeta `dist` con tu aplicación lista.

### Paso 2: Subir a Netlify

1. **Ve a [Netlify Drop](https://app.netlify.com/drop)**
2. **Arrastra la carpeta `dist`** al navegador
3. **¡Listo!** Tu sitio estará en línea en segundos

**Nota:** Esta opción NO permite actualizaciones automáticas. Tendrás que repetir el proceso cada vez que hagas cambios.

---

## 🔄 Actualizar tu aplicación

### Si usaste GitHub (Opción 1):

```bash
# Haz tus cambios en el código
# Luego:

git add .
git commit -m "Descripción de tus cambios"
git push
```

¡Netlify detectará los cambios y actualizará automáticamente!

### Si usaste Drag & Drop (Opción 2):

```bash
npm run build
```

Luego arrastra la nueva carpeta `dist` a Netlify Drop otra vez.

---

## ✅ Verificar que todo funciona

Después del despliegue, verifica:

1. ✅ La página de inicio se carga correctamente
2. ✅ Puedes navegar entre páginas (Inicio, Ejemplos, Cómo Funciona)
3. ✅ El formulario (iframe) se muestra correctamente
4. ✅ La página de pago funciona
5. ✅ El botón de WhatsApp flotante funciona
6. ✅ Todo se ve bien en móvil

---

## 🚨 Problemas Comunes

### "Build failed" en Netlify

**Solución:** Verifica que tu `package.json` tenga todas las dependencias correctas.

### El iframe del formulario no se muestra

**Solución:** Algunos navegadores bloquean iframes por seguridad. Verifica en la consola (F12).

### Los estilos no se cargan

**Solución:** Ejecuta `npm run build` de nuevo y verifica que la carpeta `dist` se creó correctamente.

### "Module not found"

**Solución:** 
```bash
rm -rf node_modules
npm install
npm run build
```

---

## 🎨 Personalización Post-Despliegue

### Cambiar precios de paquetes

Edita `src/App.jsx`, busca la variable `paquetes` en `PaginaPago` y modifica los precios.

### Añadir tus videos reales

Edita `src/App.jsx`, busca `ejemplosVideo` y añade tus URLs reales de YouTube o Vimeo.

### Actualizar información de contacto

Busca en `src/App.jsx`:
- Número de Bizum
- IBAN de transferencia
- Email
- Teléfono

---

## 📊 Analytics (Opcional)

### Añadir Google Analytics

1. Crea una cuenta en [Google Analytics](https://analytics.google.com)
2. Obtén tu Measurement ID (tipo: G-XXXXXXXXXX)
3. En Netlify, ve a **"Site configuration"** → **"Build & deploy"** → **"Post processing"**
4. Activa **"Snippet injection"**
5. Añade el script de Google Analytics

---

## 🔐 Configurar Stripe (Pagos con tarjeta)

### Paso 1: Crear cuenta Stripe

1. Ve a [stripe.com](https://stripe.com)
2. Crea cuenta (es gratis)
3. Completa la verificación de identidad

### Paso 2: Obtener claves API

1. En el dashboard de Stripe, ve a **"Developers"** → **"API keys"**
2. Copia tu **"Publishable key"** (empieza con pk_test_...)
3. Copia tu **"Secret key"** (empieza con sk_test_...)

### Paso 3: Añadir variables de entorno en Netlify

1. En Netlify, ve a **"Site configuration"** → **"Environment variables"**
2. Añade:
   - `VITE_STRIPE_PUBLIC_KEY` = tu publishable key
   - `STRIPE_SECRET_KEY` = tu secret key (solo backend)

### Paso 4: Implementar en el código

Instala la librería:
```bash
npm install @stripe/stripe-js
```

En `src/App.jsx`, modifica la función `handleStripePayment`:

```javascript
import { loadStripe } from '@stripe/stripe-js';

const handleStripePayment = async () => {
  const stripe = await loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);
  
  // Aquí necesitarás un backend para crear la sesión
  // Por ahora, redirige a WhatsApp como fallback
  window.open('https://wa.me/34600627593', '_blank');
};
```

**Nota:** Para Stripe completo necesitas un backend (Node.js, Netlify Functions, etc.)

---

## 📞 Necesitas Ayuda?

Si encuentras problemas:

1. Revisa la consola del navegador (F12)
2. Revisa los logs de build en Netlify
3. Busca el error específico en Google
4. Contacta soporte de Netlify (chat en vivo)

---

## 🎉 ¡Felicidades!

Tu aplicación de videocuentos está en línea. Ahora puedes:

1. Compartir el link en tus redes sociales
2. Añadirlo a tu perfil de Instagram
3. Enviar por WhatsApp a clientes potenciales
4. Usar en tus tarjetas de visita (código QR)

**Tu aplicación funcionará 24/7 de forma gratuita en Netlify!**
