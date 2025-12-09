# 🚀 INSTRUCCIONES PARA SUBIR A GITHUB

## Esta carpeta contiene SOLO los archivos necesarios

✅ Todo listo para arrastrar a GitHub Desktop

---

## 📋 PASOS SIMPLES:

### Opción 1: Con GitHub Desktop (MÁS FÁCIL)

1. **Descarga GitHub Desktop** (si no lo tienes)
   - Ve a: https://desktop.github.com
   - Descarga e instala

2. **Abre GitHub Desktop**
   - Haz login con tu cuenta de GitHub

3. **Arrastra esta carpeta completa** a GitHub Desktop
   - Literalmente arrastra la carpeta "SUBIR-A-GITHUB" a la ventana

4. **Completa la información:**
   - Name: `videocuentos-fontanella`
   - Description: `Aplicación web para videocuentos personalizados`

5. **Click en "Publish repository"**
   - Elige si quieres que sea público o privado
   - ¡Listo! Ya está en GitHub

---

### Opción 2: Subir directamente desde GitHub.com

1. **Ve a GitHub.com** y haz login

2. **Crea nuevo repositorio:**
   - Click en "+" → "New repository"
   - Nombre: `videocuentos-fontanella`
   - Descripción: `Aplicación web para videocuentos personalizados`
   - Público o Privado (tú eliges)
   - Click "Create repository"

3. **En la página del repositorio nuevo:**
   - Verás un botón "uploading an existing file"
   - Click en ese link

4. **Arrastra TODO el contenido** de esta carpeta
   - Selecciona todos los archivos y carpetas de "SUBIR-A-GITHUB"
   - Arrástralos a la página de GitHub
   - Espera a que suban (puede tardar un minuto)

5. **Scroll hasta abajo:**
   - En "Commit changes" escribe: `Initial commit - Aplicación videocuentos`
   - Click en "Commit changes"

6. **¡Listo!** Tu código está en GitHub

---

## ✅ Qué hay en esta carpeta:

```
SUBIR-A-GITHUB/
├── src/                    (Código de la aplicación)
│   ├── App.jsx            (Aplicación principal)
│   ├── main.jsx           (Punto de entrada)
│   └── index.css          (Estilos)
│
├── .gitignore             (Archivos a ignorar)
├── index.html             (HTML principal)
├── package.json           (Dependencias)
├── vite.config.js         (Config de Vite)
├── tailwind.config.js     (Config de Tailwind)
├── postcss.config.js      (Config de PostCSS)
├── netlify.toml           (Config de Netlify)
│
└── *.md                   (Guías de documentación)
```

---

## 🎯 Después de subir a GitHub:

1. **Ve a Netlify** (https://app.netlify.com)

2. **Haz login** (o crea cuenta gratuita)

3. **Click en "Add new site" → "Import an existing project"**

4. **Selecciona "Deploy with GitHub"**

5. **Autoriza Netlify** a acceder a GitHub

6. **Selecciona tu repositorio** `videocuentos-fontanella`

7. **Click en "Deploy site"**
   - Netlify detectará automáticamente la configuración
   - Tardará 2-5 minutos en compilar

8. **¡Tu sitio estará en línea!**
   - Te dará una URL temporal
   - Puedes cambiar el nombre del sitio en configuración

---

## 💡 IMPORTANTE:

Esta carpeta NO incluye:
- ❌ node_modules (se instalan automáticamente en Netlify)
- ❌ dist (se genera automáticamente al compilar)
- ❌ Archivos temporales

GitHub y Netlify se encargarán de todo eso automáticamente.

---

## 🆘 ¿Problemas?

Si GitHub te pide credenciales:
- Usa tu email y contraseña de GitHub
- Si tienes 2FA activado, necesitarás un token (GitHub te guiará)

Si Netlify no compila:
- Revisa los logs del build
- La configuración en `netlify.toml` debería funcionar automáticamente

---

## 🎉 ¡Ya está!

Una vez subido a GitHub y desplegado en Netlify:
- Tendrás tu aplicación en línea
- URL: `https://tu-sitio.netlify.app`
- Gratis para siempre
- Actualizaciones automáticas cuando hagas cambios

¡Es así de fácil!
