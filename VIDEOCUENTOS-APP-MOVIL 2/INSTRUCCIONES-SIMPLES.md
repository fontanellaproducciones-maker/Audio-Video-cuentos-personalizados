# 🎯 INSTRUCCIONES SÚPER SIMPLES

## ✅ SOLO EDITAS 1 ARCHIVO: `src/config.js`

---

## 📍 DÓNDE CAMBIAR CADA COSA:

### 1. 📸 FOTO DE PAQUETES
**Archivo:** `src/config.js`  
**Línea:** 14

```javascript
imagenPortada: "AQUI_TU_URL_DE_CLOUDINARY",
```

---

### 2. 🎨 COLOR DE LA APP
**Archivo:** `src/config.js`  
**Línea:** 8

```javascript
principal: "blue",  // Cambia a: purple, pink, green, red
```

---

### 3. 📞 TU EMAIL Y WHATSAPP
**Archivo:** `src/config.js`  
**Líneas:** 24-28

```javascript
contacto: {
  email: "TU_EMAIL@gmail.com",
  whatsapp: "34TU_NUMERO",
},
```

---

### 4. 💳 TU BIZUM E IBAN
**Archivo:** `src/config.js`  
**Líneas:** 31-35

```javascript
pago: {
  bizum: "TU_NUMERO_BIZUM",
  iban: "ES12 3456 7890...",
  titular: "Tu Nombre",
},
```

---

### 5. 🎁 TUS PRODUCTOS Y PRECIOS
**Archivo:** `src/config.js`  
**Líneas:** 39-75

```javascript
productos: [
  {
    titulo: "Nombre del producto",
    descripcion: "Descripción...",
    icono: "📖",  // Emoji que quieras
    precio: 55,   // Tu precio
    precioTexto: "Desde 55€",
  },
  // ... más productos
]
```

---

### 6. 🎬 TUS VIDEOS
**Archivo:** `src/config.js`  
**Líneas:** 82-105

```javascript
ejemplosVideos: [
  {
    titulo: "Nombre del video",
    thumbnail: "URL_MINIATURA",
    url: "https://www.youtube.com/embed/ABC123",
    duracion: "4:30",
  },
]
```

**⚠️ IMPORTANTE:**
- YouTube: `https://www.youtube.com/embed/TU_ID`
- Vimeo: `https://player.vimeo.com/video/TU_ID`

---

### 7. 🎵 TUS AUDIOS
**Archivo:** `src/config.js`  
**Líneas:** 108-125

```javascript
ejemplosAudios: [
  {
    titulo: "Nombre del audio",
    thumbnail: "URL_MINIATURA",
    url: "https://res.cloudinary.com/.../audio.mp3",
    duracion: "3:45",
  },
]
```

---

## 📤 QUÉ SUBIR A GITHUB:

### ✅ TODA LA CARPETA `VIDEOCUENTOS-APP-MOVIL`

Contiene:
- ✅ `src/config.js` ← **Este es el que editas**
- ✅ `src/App.jsx` ← No toques este
- ✅ Otros archivos necesarios

---

## 🚀 PASOS PARA PUBLICAR:

```
1️⃣ Edita src/config.js
   └─ Cambia: fotos, precios, contacto, videos

2️⃣ Sube TODO a GitHub
   └─ Arrastra carpeta completa a GitHub Desktop
   └─ O sube desde GitHub.com

3️⃣ Conecta con Netlify
   └─ Import from GitHub
   └─ Selecciona tu repositorio
   └─ Deploy automático

4️⃣ ¡Tu web está online!
   └─ URL: https://tu-sitio.netlify.app
```

---

## ⚡ RESUMEN VISUAL:

```
VIDEOCUENTOS-APP-MOVIL/
│
├── src/
│   └── config.js  ← 🔥 SOLO EDITAS ESTE
│
├── (Otros archivos)
│   └── No los toques
│
└── LEEME-PRIMERO.md  ← Lee esto
```

---

## 💡 CONSEJOS:

✅ **Sube tus fotos/videos a Cloudinary primero**  
✅ **Copia las URLs completas**  
✅ **Pega en config.js**  
✅ **Guarda el archivo**  
✅ **Sube a GitHub**  
✅ **¡Listo!**

---

## 🆘 SI ALGO FALLA:

1. Revisa que las URLs tengan `https://`
2. Verifica que no falten comillas `"`
3. Asegúrate de que las comas `,` estén bien

---

## 🎉 ¡ESO ES TODO!

Solo editas **UN archivo** (`config.js`)  
Subes TODO a GitHub  
Netlify hace el resto  

**Tu app estará online en 5 minutos** ⚡
