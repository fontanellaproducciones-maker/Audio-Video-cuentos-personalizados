// ========================================
// 📝 ARCHIVO DE CONFIGURACIÓN
// ========================================
// Edita este archivo para cambiar el contenido de tu aplicación
// Es FÁCIL - Solo cambia los textos y URLs entre comillas

// ========================================
// 📞 INFORMACIÓN DE CONTACTO
// ========================================
export const contacto = {
  email: "fontanellaproducciones@gmail.com",
  telefono: "+34 600 627 593",
  whatsapp: "34600627593", // Sin espacios ni símbolos
  ubicacion: "Asturias, España"
};

// ========================================
// 🎬 EJEMPLOS DE VIDEOCUENTOS
// ========================================
// Sube tus videos a Cloudinary y copia las URLs aquí
export const ejemplosVideo = [
  {
    id: 1,
    titulo: "Cuento de Bebé - María",
    thumbnail: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400",
    url: "TU_VIDEO_1",
    tipo: "Bebé"
  },
  {
    id: 2,
    titulo: "Historia de Boda - Ana & Carlos",
    thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400",
    url: "TU_VIDEO_2",
    tipo: "Boda"
  },
  {
    id: 3,
    titulo: "Cumpleaños 70 - Abuela Rosa",
    thumbnail: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400",
    url: "TU_VIDEO_3",
    tipo: "Cumpleaños"
  }
];

// ========================================
// 🎵 EJEMPLOS DE AUDIOS
// ========================================
export const ejemplosAudio = [
  {
    id: 1,
    titulo: "Cuento narrado - El viaje de Lucas",
    duracion: "3:45",
    url: "TU_AUDIO_1"
  },
  {
    id: 2,
    titulo: "Historia de amor - Nuestros 25 años",
    duracion: "5:20",
    url: "TU_AUDIO_2"
  },
  {
    id: 3,
    titulo: "Aventura personalizada - Sofía",
    duracion: "4:10",
    url: "TU_AUDIO_3"
  }
];

// ========================================
// 💰 PAQUETES Y PRECIOS
// ========================================
export const paquetes = [
  {
    id: 'basico',
    nombre: 'Cuento Especial',
    precio: 55,
    duracion: '3-5 min',
    caracteristicas: [
      'Historia personalizada',
      '15-20 fotos',
      'Música de biblioteca',
      '1 revisión',
      'Entrega digital MP4'
    ]
  },
  {
    id: 'premium',
    nombre: 'Cuento Premium',
    precio: 90,
    duracion: '5-8 min',
    destacado: true,
    caracteristicas: [
      'Historia extendida',
      '25-30 fotos',
      'Música personalizada',
      'Locución profesional',
      '2 revisiones',
      'Entrega digital + USB'
    ]
  },
  {
    id: 'deluxe',
    nombre: 'Cuento de Lujo',
    precio: 145,
    duracion: '8-12 min',
    caracteristicas: [
      'Historia completa',
      '40+ fotos',
      'Música exclusiva',
      'Locución en estudio',
      'Efectos especiales',
      '3 revisiones',
      'Packaging premium'
    ]
  }
];

// ========================================
// 💳 INFORMACIÓN DE PAGO
// ========================================
export const infoPago = {
  bizum: "600 627 593",
  iban: "ES00 0000 0000 0000 0000 0000", // ⚠️ ACTUALIZA CON TU IBAN REAL
  titular: "Isabel Fontanella"
};

// ========================================
// 📊 ESTADÍSTICAS (Hero Section)
// ========================================
export const estadisticas = {
  cuentosCreados: "500+",
  satisfaccion: "100%",
  valoracion: "⭐⭐⭐⭐⭐"
};

// ========================================
// 📧 CONFIGURACIÓN DE EMAILS
// ========================================
export const emailConfig = {
  // Email que recibirá las notificaciones
  emailNotificaciones: "fontanellaproducciones@gmail.com",
  
  // Asunto de los emails
  asuntoPedido: "Nuevo pedido de videocuento - Fontanella Producciones",
  asuntoConsulta: "Nueva consulta - Fontanella Producciones",
  
  // Mensajes de confirmación
  mensajeConfirmacion: `¡Gracias por tu pedido!
  
Hemos recibido tu solicitud correctamente. 
Te contactaremos en las próximas 24 horas para confirmar todos los detalles.

Mientras tanto, si tienes alguna duda:
📧 fontanellaproducciones@gmail.com
📱 +34 600 627 593
💬 WhatsApp: https://wa.me/34600627593

¡Estamos emocionados de crear tu videocuento!

Fontanella Producciones
Creando recuerdos que emocionan para siempre`
};

// ========================================
// 🎨 TEXTOS PRINCIPALES
// ========================================
export const textos = {
  heroTitulo: "Videocuentos que Emocionan para Siempre",
  heroSubtitulo: "Historias totalmente personalizadas con tus fotos, música y locución. El regalo único e irrepetible que guardará para toda la vida.",
  
  // Puedes añadir más textos aquí si quieres cambiarlos fácilmente
};

// ========================================
// 📝 NOTAS PARA EDITAR:
// ========================================
/*
1. VIDEOS Y FOTOS:
   - Sube a Cloudinary: https://cloudinary.com
   - Copia la URL completa
   - Reemplaza en ejemplosVideo y ejemplosAudio

2. PRECIOS:
   - Cambia solo el número en "precio: 90"
   - No toques las comillas ni las comas

3. BIZUM E IBAN:
   - Pon tu número/IBAN real
   - Mantén el formato entre comillas

4. DESPUÉS DE EDITAR:
   - Guarda el archivo
   - Si usas GitHub: git add . && git commit -m "Actualizar contenido" && git push
   - Netlify se actualizará automáticamente

5. ¿DUDAS?
   - Cada línea explica qué hace
   - No borres las comas al final de las líneas
   - No quites las comillas
*/
