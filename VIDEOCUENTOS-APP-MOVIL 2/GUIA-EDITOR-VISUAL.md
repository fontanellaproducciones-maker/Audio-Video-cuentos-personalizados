# 🎨 EDITOR VISUAL DE CONTENIDO

## ✨ Ahora es súper fácil editar tu contenido

He creado un archivo especial llamado `config.js` donde puedes cambiar TODO el contenido sin tocar el código complicado.

---

## 📁 Dónde está: `src/config.js`

Este archivo tiene TODO lo que normalmente querrás cambiar:
- ✅ Videos y fotos
- ✅ Precios
- ✅ Información de contacto
- ✅ Bizum e IBAN
- ✅ Textos principales

---

## 🎯 Cómo usar

### Opción 1: Editor de texto cualquiera

Abre `src/config.js` con:
- Notepad (Windows)
- TextEdit (Mac)
- VS Code (recomendado - gratis y con colores)

### Opción 2: Directamente en GitHub

1. Ve a tu repositorio en GitHub
2. Click en `src/config.js`
3. Click en el lápiz ✏️ (editar)
4. Haz cambios
5. Scroll abajo → "Commit changes"
6. ¡Netlify actualiza automáticamente!

---

## 📝 Qué puedes cambiar (ejemplos)

### 1️⃣ Cambiar un video

**ANTES:**
```javascript
{
  id: 1,
  titulo: "Cuento de Bebé - María",
  thumbnail: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400",
  url: "TU_VIDEO_1",
  tipo: "Bebé"
}
```

**DESPUÉS:**
```javascript
{
  id: 1,
  titulo: "Videocuento Emma - Primer Año",
  thumbnail: "https://res.cloudinary.com/tu-cuenta/image/upload/emma-thumb.jpg",
  url: "https://res.cloudinary.com/tu-cuenta/video/upload/emma-video.mp4",
  tipo: "Bebé"
}
```

### 2️⃣ Cambiar un precio

**ANTES:**
```javascript
precio: 90,
```

**DESPUÉS:**
```javascript
precio: 95,
```

### 3️⃣ Cambiar tu IBAN

**ANTES:**
```javascript
iban: "ES00 0000 0000 0000 0000 0000",
```

**DESPUÉS:**
```javascript
iban: "ES12 3456 7890 1234 5678 9012",
```

---

## ⚠️ REGLAS IMPORTANTES

### ✅ SÍ hacer:
- ✅ Cambiar textos entre comillas
- ✅ Cambiar números
- ✅ Añadir más videos (copiar estructura)
- ✅ Guardar después de cada cambio

### ❌ NO hacer:
- ❌ Borrar las comas al final: `,`
- ❌ Borrar las comillas: `"texto"`
- ❌ Borrar los corchetes: `[]`
- ❌ Borrar las llaves: `{}`

---

## 🎬 Añadir un video nuevo

Copia este bloque completo y añádelo a la lista:

```javascript
{
  id: 4,  // ⚠️ Cambia el número (debe ser único)
  titulo: "Tu título aquí",
  thumbnail: "URL de la miniatura",
  url: "URL del video",
  tipo: "Bebé"  // O "Boda" o "Cumpleaños"
},
```

**Nota:** No olvides la coma al final `,`

---

## 💰 Añadir un paquete nuevo

Copia este bloque:

```javascript
{
  id: 'nuevo',
  nombre: 'Mi Paquete Nuevo',
  precio: 120,
  duracion: '6-8 min',
  destacado: false,  // true para destacarlo con estrella
  caracteristicas: [
    'Característica 1',
    'Característica 2',
    'Característica 3'
  ]
},
```

---

## 🔄 Actualizar después de editar

### Si usas GitHub:

```bash
git add src/config.js
git commit -m "Actualizar contenido"
git push
```

Netlify detecta el cambio y actualiza automáticamente (2-3 minutos).

### Si editaste en GitHub web:

¡Ya está! El commit automático dispara el deploy.

---

## 🎨 ALTERNATIVA: Editor Visual Completo

Si quieres un editor con interfaz gráfica (sin ver código):

### Opción A: Netlify CMS (Gratis)

**Qué es:** Panel de administración visual para tu sitio

**Cómo se ve:**
- Campos de formulario para cada cosa
- Subir imágenes arrastrando
- Vista previa en tiempo real
- Botón "Publicar" cuando termines

**Configuración (30 min):**

1. Añado archivo `admin/config.yml`
2. Defines qué campos editar
3. Accedes en: `https://tu-sitio.netlify.app/admin`
4. Login con GitHub
5. ¡Editor visual completo!

**¿Quieres que lo configure?** Dime y lo hago.

### Opción B: Forestry.io (También gratis)

Similar a Netlify CMS pero con más funciones:
- Editor WYSIWYG (lo que ves es lo que obtienes)
- Mejor para no técnicos
- Vista previa más bonita

---

## 🆘 Errores comunes

### Error 1: "Syntax Error"

**Causa:** Olvidaste una coma o comilla

**Solución:**
1. Busca la línea del error
2. Verifica que cada línea termine en coma (excepto la última)
3. Verifica que abras y cierres comillas: `"texto"`

### Error 2: El sitio no se actualiza

**Solución:**
1. Ve a Netlify → Tu sitio → Deploys
2. Verifica que el último deploy sea exitoso (verde)
3. Si es rojo, click para ver el error
4. Limpia caché del navegador (Ctrl+Shift+R)

### Error 3: Video no se muestra

**Causa:** URL incorrecta o video no público

**Solución:**
1. Abre la URL del video en nueva pestaña
2. Verifica que cargue
3. Si es Cloudinary, verifica que esté en "public"

---

## 💡 TRUCOS PRO

### Truco 1: Comentarios para organizarte

Puedes añadir notas que el código ignora:

```javascript
// Este video es para la página de inicio
{
  id: 1,
  titulo: "Video principal"
  // ...
}
```

### Truco 2: Desactivar un video temporalmente

En vez de borrarlo, coméntalo:

```javascript
/* TEMPORALMENTE DESACTIVADO
{
  id: 5,
  titulo: "Este video",
  // ...
},
*/
```

### Truco 3: Probar localmente antes de subir

```bash
npm run dev
```

Abre `http://localhost:3000` y ve los cambios en tiempo real.

---

## 📱 Editar desde el móvil

Sí, ¡puedes editar desde el móvil!

1. **GitHub App** (iOS/Android)
   - Descarga GitHub app
   - Navega a tu repo
   - Edita `config.js`
   - Commit desde el móvil

2. **O desde navegador móvil**
   - github.com → tu repo
   - Igual que desde PC

---

## 🎉 Resumen

### Para cambios simples:
→ Edita `src/config.js`
→ Cambia textos y URLs
→ Guarda y sube a GitHub
→ ¡Listo en 2 minutos!

### Para editor visual completo:
→ Dime y te configuro Netlify CMS
→ Tendrás panel con botones
→ Arrastrar y soltar
→ Sin ver código nunca

---

## 📞 ¿Necesitas ayuda?

Si te atascas editando:
1. Revisa este archivo
2. Busca el error exacto en Google
3. O pregúntame y te ayudo

**El archivo `config.js` está diseñado para ser FÁCIL. Si algo no está claro, puedo mejorarlo.**

---

¿Quieres que configure Netlify CMS para tener editor visual completo?
