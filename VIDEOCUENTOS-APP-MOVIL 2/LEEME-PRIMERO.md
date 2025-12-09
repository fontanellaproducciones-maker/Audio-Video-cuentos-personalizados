# 🎯 GUÍA RÁPIDA - APP VIDEOCUENTOS

## ✅ TODO CONFIGURADO EN UN SOLO ARCHIVO

Solo tienes que editar: **`src/config.js`**

---

## 📝 QUÉ CAMBIAR EN config.js:

### 1. 📸 **Imagen de Portada** (línea ~14)
```javascript
imagenPortada: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800",
```
👉 Cambia por tu URL de Cloudinary con la foto de paquetes

---

### 2. 🎨 **Colores** (líneas ~7-10)
```javascript
colores: {
  principal: "blue",  // Cambia a: purple, pink, green, red, orange
}
```
👉 Elige el color que prefieras

---

### 3. 📞 **Datos de Contacto** (líneas ~24-28)
```javascript
contacto: {
  email: "fontanellaproducciones@gmail.com",  // 👈 Tu email
  whatsapp: "34600627593",                    // 👈 Tu WhatsApp
}
```

---

### 4. 💳 **Datos de Pago** (líneas ~31-36)
```javascript
pago: {
  bizum: "600 627 593",          // 👈 Tu número Bizum
  iban: "ES00 0000 ...",         // 👈 Tu IBAN completo
  titular: "Isabel Fontanella",  // 👈 Tu nombre
}
```

---

### 5. 🎁 **Tus Productos** (líneas ~39-79)
```javascript
{
  id: 1,
  titulo: "Cuento Personalizado",     // 👈 Nombre del producto
  descripcion: "Transforma tus...",   // 👈 Descripción
  icono: "📖",                        // 👈 Emoji que prefieras
  precio: 55,                         // 👈 Precio en euros
  precioTexto: "Desde 55€",           // 👈 Texto del precio
  destacado: false,                   // 👈 true para marcarlo como popular
},
```
👉 Edita los 4 productos que tienes

---

### 6. 🎬 **Tus Videos** (líneas ~82-105)
```javascript
{
  id: 1,
  titulo: "Videocuento Bebé María",
  tipo: "Video",
  thumbnail: "URL_DE_LA_MINIATURA",              // 👈 Imagen de portada
  url: "https://www.youtube.com/embed/ABC123",  // 👈 URL del video
  duracion: "4:30",                              // 👈 Duración
},
```
👉 Añade todos tus videos de ejemplo

**IMPORTANTE para YouTube:**
- ❌ NO uses: `https://www.youtube.com/watch?v=ABC123`
- ✅ USA: `https://www.youtube.com/embed/ABC123`

**Para Vimeo:**
- ✅ USA: `https://player.vimeo.com/video/123456789`

---

### 7. 🎵 **Tus Audios** (líneas ~108-125)
```javascript
{
  id: 1,
  titulo: "Cuento Narrado",
  tipo: "Audio",
  thumbnail: "URL_MINIATURA",
  url: "https://res.cloudinary.com/tu-cloud/upload/audio.mp3",  // 👈 Tu audio
  duracion: "3:45",
},
```

---

## 🚀 SUBIR A GITHUB Y NETLIFY

### Archivos que subes a GitHub:

✅ **TODA la carpeta VIDEOCUENTOS-APP-MOVIL**

Contiene:
- ✅ `src/config.js` (tu configuración)
- ✅ `src/App.jsx` (la aplicación)
- ✅ `src/main.jsx`
- ✅ `src/index.css`
- ✅ `index.html`
- ✅ `package.json`
- ✅ `vite.config.js`
- ✅ `tailwind.config.js`
- ✅ `postcss.config.js`
- ✅ `netlify.toml`
- ✅ `.gitignore`

---

## 📤 PASOS PARA SUBIR:

### Opción 1: GitHub Desktop (MÁS FÁCIL)

1. Arrastra la carpeta **VIDEOCUENTOS-APP-MOVIL** a GitHub Desktop
2. Ponle nombre: `videocuentos-fontanella`
3. Click "Publish repository"
4. ¡Listo!

### Opción 2: Subir archivos directamente

1. Crea repositorio en GitHub.com
2. Arrastra TODOS los archivos de la carpeta
3. Commit changes
4. ¡Listo!

---

## 🌐 CONECTAR CON NETLIFY:

1. Ve a Netlify.com
2. "Add new site" → "Import from GitHub"
3. Selecciona tu repositorio
4. ¡Deploy automático!

**Netlify detecta automáticamente todo** gracias al archivo `netlify.toml`

---

## 🔄 ACTUALIZAR TU APP:

Cada vez que cambies algo en `config.js`:

1. Edita `src/config.js`
2. Guarda el archivo
3. Sube los cambios a GitHub
4. Netlify actualiza automáticamente tu web

---

## 💡 RESUMEN ULTRA SIMPLE:

```
1. Edita src/config.js
   - Pon tus fotos, videos, precios, datos de pago
   
2. Sube TODO a GitHub
   - Arrastra carpeta completa
   
3. Conecta con Netlify
   - Automático

4. ¡Tu web está online!
```

---

## ✅ CHECKLIST ANTES DE SUBIR:

- [ ] Subí mi foto de paquetes a Cloudinary
- [ ] Copié la URL en config.js
- [ ] Puse mis datos de contacto (email, WhatsApp)
- [ ] Puse mi Bizum e IBAN
- [ ] Edité mis productos y precios
- [ ] Subí mis videos a YouTube/Cloudinary
- [ ] Puse las URLs de mis videos en config.js
- [ ] Guardé el archivo config.js

---

## 🆘 AYUDA:

**Si algo falla:**
1. Revisa que no falten comillas `"` en config.js
2. Verifica que las URLs sean completas (con https://)
3. Asegúrate de que las comas `,` estén bien puestas

**Las URLs de YouTube deben ser:**
- ✅ `https://www.youtube.com/embed/ABC123`
- ❌ NO `https://www.youtube.com/watch?v=ABC123`

---

## 🎉 ¡ESO ES TODO!

Solo editas **UN archivo** (config.js) y subes todo a GitHub.

¡Tu app estará online en minutos!
