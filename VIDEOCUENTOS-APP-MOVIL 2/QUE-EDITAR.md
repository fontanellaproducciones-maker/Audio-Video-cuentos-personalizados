# 🎯 GUÍA RÁPIDA - QUÉ CAMBIAR Y DÓNDE

## ✅ SOLO EDITA ESTE ARCHIVO: `src/config.js`

Todo lo que necesitas personalizar está en **UN SOLO ARCHIVO**: `src/config.js`

---

## 📝 QUÉ CAMBIAR EN `config.js`:

### 1️⃣ TU IMAGEN DE PORTADA (línea ~26)
```javascript
imagenPortada: {
  url: 'AQUI_TU_URL_DE_PAQUETES_REGALO',
}
```

**Cómo obtener la URL:**
- Sube tu foto de paquetes a Cloudinary
- Copia la URL completa
- Pégala aquí

---

### 2️⃣ TUS PRODUCTOS (línea ~32)
```javascript
productos: [
  {
    id: 1,
    nombre: 'Cuento Personalizado',
    descripcion: 'Tu descripción aquí...',
    icono: '📖', // Cambia el emoji
    precio: 45, // Cambia el precio
    precioTexto: 'Desde 45€',
    destacado: false, // true para resaltar
  },
  // Añade más productos copiando este formato
]
```

**Para añadir un producto nuevo:**
1. Copia todo el bloque `{ id: 1, nombre: ... }`
2. Pégalo debajo
3. Cambia el `id` (debe ser único: 5, 6, 7...)
4. Modifica nombre, descripción, precio, etc.

---

### 3️⃣ TUS EJEMPLOS DE VIDEOS (línea ~69)
```javascript
ejemplosVideos: [
  {
    id: 1,
    titulo: 'Videocuento Bebé María',
    tipo: 'Video',
    duracion: '4:30',
    thumbnail: 'URL_MINIATURA_DEL_VIDEO',
    url: 'URL_DEL_VIDEO_COMPLETO',
  },
]
```

**Pasos:**
1. Sube tus videos a Cloudinary/YouTube
2. Sube también una miniatura (imagen de preview)
3. Copia las URLs
4. Pégalas en `thumbnail` y `url`

---

### 4️⃣ TUS EJEMPLOS DE AUDIOS (línea ~92)
```javascript
ejemplosAudios: [
  {
    id: 1,
    titulo: 'Cuento Narrado - Lucas',
    duracion: '3:45',
    thumbnail: 'URL_IMAGEN_REPRESENTATIVA',
    url: 'URL_DEL_AUDIO_MP3',
  },
]
```

Igual que los videos, pero con archivos MP3.

---

### 5️⃣ TUS DATOS DE PAGO (línea ~113)
```javascript
pago: {
  bizum: {
    activo: true,
    numero: 'TU_NUMERO_BIZUM', // ⚠️ CAMBIA ESTO
    concepto: 'Videocuento + Tu Nombre',
  },
  
  transferencia: {
    activo: true,
    titular: 'Tu Nombre Completo', // ⚠️ CAMBIA ESTO
    iban: 'ES12 3456 7890...', // ⚠️ CAMBIA ESTO
    concepto: 'Videocuento + Tu Nombre',
  },
}
```

**IMPORTANTE:** Pon tu número de Bizum e IBAN reales.

---

### 6️⃣ CAMBIAR COLORES (línea ~10)
```javascript
colores: {
  principal: 'blue', // Opciones: blue, purple, pink, green, red, orange
}
```

Simplemente cambia `'blue'` por otro color.

---

## 🚀 DESPUÉS DE EDITAR `config.js`:

### Opción 1: Probar en tu ordenador
```bash
npm install
npm run dev
```
Abre http://localhost:5173 y verás los cambios.

### Opción 2: Subir directo a GitHub
1. Edita `src/config.js` con tus datos
2. Guarda el archivo
3. Sube TODO a GitHub (ver COMO-SUBIR-A-GITHUB.md)
4. Conecta con Netlify
5. ¡Tu app estará online!

---

## ❌ NO EDITES ESTOS ARCHIVOS:

- ❌ `src/App.jsx` (código de la app)
- ❌ `package.json`
- ❌ `vite.config.js`
- ❌ `tailwind.config.js`
- ❌ Cualquier otro archivo

**Solo edita `src/config.js` y ya está.**

---

## 📋 CHECKLIST ANTES DE SUBIR:

```
✅ Cambié la URL de mi imagen de paquetes
✅ Puse mis productos con precios correctos
✅ Subí mis videos/audios a Cloudinary
✅ Puse las URLs de mis ejemplos
✅ Puse mi número de Bizum
✅ Puse mi IBAN real
✅ Probé localmente (opcional)
✅ Listo para subir a GitHub
```

---

## 🆘 ¿PROBLEMAS?

**La app no carga:**
- Verifica que todas las URLs sean correctas
- Asegúrate de que las URLs empiecen con `https://`

**Los videos no se ven:**
- URLs de Cloudinary deben ser públicas
- Videos de YouTube deben ser públicos o no listados

**Los colores no cambian:**
- Usa solo estos: `blue, purple, pink, green, red, orange`
- Escríbelos en minúsculas

---

## 💡 EJEMPLO COMPLETO DE `config.js` EDITADO:

```javascript
export const CONFIG = {
  colores: {
    principal: 'purple', // ✅ Cambié a morado
  },
  
  negocio: {
    nombre: 'CUENTOS PERSONALIZADOS',
    telefono: '34612345678', // ✅ Mi número real
  },
  
  imagenPortada: {
    url: 'https://res.cloudinary.com/mi-cuenta/image/upload/paquetes.jpg', // ✅ Mi foto
  },
  
  productos: [
    {
      id: 1,
      nombre: 'Cuento Digital',
      precio: 50, // ✅ Mi precio
      precioTexto: 'Solo 50€',
      // ... resto igual
    },
  ],
  
  pago: {
    bizum: {
      numero: '612 345 678', // ✅ Mi Bizum
    },
    transferencia: {
      iban: 'ES91 2100 0418 4502 0005 1332', // ✅ Mi IBAN real
    },
  },
};
```

---

## 🎉 ¡ESO ES TODO!

Con editar `src/config.js` tienes tu app personalizada.

El resto de archivos NO los toques, funcionan automáticamente.
