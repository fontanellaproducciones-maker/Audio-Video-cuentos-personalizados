# 📤 QUÉ SUBIR A GITHUB Y NETLIFY

## ✅ SUBE TODA ESTA CARPETA A GITHUB

Arrastra o sube **TODA la carpeta** `VIDEOCUENTOS-APP-MOVIL` a GitHub.

---

## 📁 ARCHIVOS QUE CONTIENE (y se suben automáticamente):

```
VIDEOCUENTOS-APP-MOVIL/
├── src/
│   ├── config.js          ✅ TU ARCHIVO (el que editas)
│   ├── App.jsx            ✅ Código de la app
│   ├── main.jsx           ✅ Punto de entrada
│   └── index.css          ✅ Estilos
│
├── .gitignore             ✅ Ignora archivos temporales
├── index.html             ✅ HTML principal
├── package.json           ✅ Dependencias
├── vite.config.js         ✅ Config de Vite
├── tailwind.config.js     ✅ Config de Tailwind
├── postcss.config.js      ✅ Config de PostCSS
├── netlify.toml           ✅ Config de Netlify
│
└── *.md                   ✅ Guías (opcional subir)
```

---

## 🚀 PROCESO COMPLETO:

### 1️⃣ EDITA TUS DATOS
Abre `src/config.js` y personaliza:
- Imagen de portada
- Productos
- Videos/Audios
- Datos de pago

### 2️⃣ SUBE A GITHUB

**Opción A - GitHub Desktop (MÁS FÁCIL):**
1. Descarga GitHub Desktop: https://desktop.github.com
2. Arrastra la carpeta completa a GitHub Desktop
3. Dale "Publish repository"
4. ¡Listo!

**Opción B - Desde GitHub.com:**
1. Ve a GitHub.com → Nuevo repositorio
2. Nombre: `videocuentos-fontanella`
3. En la página del repo → "uploading an existing file"
4. Arrastra TODOS los archivos de esta carpeta
5. Commit → "Initial commit"

### 3️⃣ DESPLIEGA EN NETLIFY
1. Ve a Netlify.com → Login/Registro
2. "Add new site" → "Import from GitHub"
3. Selecciona tu repositorio `videocuentos-fontanella`
4. Netlify detecta la config automáticamente
5. Click "Deploy site"
6. Espera 2-5 minutos
7. ¡Tu app está online!

---

## 🔄 PARA ACTUALIZAR DESPUÉS:

**Cada vez que hagas cambios en `config.js`:**

### Si usas GitHub Desktop:
1. Edita `src/config.js`
2. GitHub Desktop detecta los cambios
3. Escribe mensaje: "Actualizo mis productos"
4. Click "Commit to main"
5. Click "Push origin"
6. Netlify actualiza automáticamente en 1-2 minutos

### Si usas GitHub.com:
1. Entra a tu repositorio
2. Navega a `src/config.js`
3. Click en el icono de lápiz (Edit)
4. Haz tus cambios
5. Scroll abajo → "Commit changes"
6. Netlify actualiza automáticamente

---

## ❌ NO SUBAS ESTOS (ya están excluidos en .gitignore):

```
❌ node_modules/     (se instalan automáticamente)
❌ dist/             (se genera automáticamente)
❌ .env              (nunca subir contraseñas)
```

El archivo `.gitignore` ya los excluye automáticamente.

---

## ✅ RESUMEN ULTRA RÁPIDO:

1. **Edita:** `src/config.js` con tus datos
2. **Sube:** Toda la carpeta a GitHub (arrastra con GitHub Desktop)
3. **Despliega:** Conecta con Netlify
4. **Resultado:** App online en tu URL gratuita

---

## 🎯 ESTRUCTURA FINAL EN GITHUB:

Cuando subas todo, tu repositorio se verá así:

```
videocuentos-fontanella/
├── src/
│   ├── config.js     ← TU ARCHIVO CON TUS DATOS
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── netlify.toml
└── README.md
```

---

## 💡 IMPORTANTE:

- ✅ Sube TODO (excepto `node_modules` y `dist` que se ignoran)
- ✅ Netlify compilará automáticamente
- ✅ No necesitas hacer `npm build` manualmente
- ✅ Netlify se encarga de todo

---

## 🆘 SI NETLIFY NO COMPILA:

**Error común:** "Build failed"

**Solución:**
1. Revisa que `package.json` esté en la carpeta
2. Revisa que `netlify.toml` esté presente
3. Mira los logs del build en Netlify
4. Verifica que no haya errores en `config.js`

**99% de las veces funciona a la primera** porque la config está lista.

---

## 🎉 ¡LISTO!

Sube estos archivos a GitHub → Conecta con Netlify → App online en minutos.

Cada cambio que hagas en `config.js` se desplegará automáticamente.
