import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/ComoFunciona.css';

function ComoFunciona() {
  const pasos = [
    {
      numero: '1',
      titulo: 'Cuéntanos tu historia',
      descripcion: 'Rellena nuestro formulario contándonos la historia que quieres contar. ¿Para quién es? ¿Qué momentos quieres incluir? ¿Qué mensaje quieres transmitir?',
      icon: '📝',
      detalles: [
        'Formulario simple y guiado',
        'Puedes escribir o enviarnos notas de voz',
        'Te ayudamos a estructurar la historia',
        'Sin límite de detalles'
      ]
    },
    {
      numero: '2',
      titulo: 'Envía tus fotos y preferencias',
      descripcion: 'Sube las fotos que quieres incluir y cuéntanos tus preferencias de música y estilo. No te preocupes, te guiamos en todo el proceso.',
      icon: '📸',
      detalles: [
        'Acepta cualquier formato de foto',
        'Sistema de carga fácil y seguro',
        'Sugerencias de música por categoría',
        'Eliges el estilo de narración'
      ]
    },
    {
      numero: '3',
      titulo: 'Creamos tu videocuento',
      descripcion: 'Nuestro equipo trabaja en tu videocuento: escribimos la narrativa, seleccionamos y editamos las fotos, añadimos música y grabamos la locución.',
      icon: '🎬',
      detalles: [
        'Edición profesional personalizada',
        'Transiciones y efectos cuidados',
        'Sincronización perfecta música-imagen',
        'Locución emotiva y clara'
      ]
    },
    {
      numero: '4',
      titulo: 'Revisas y apruebas',
      descripcion: 'Te enviamos un preview del videocuento. Puedes pedir cambios hasta que quede perfecto. Tus revisiones están incluidas.',
      icon: '👀',
      detalles: [
        '1-3 revisiones según paquete',
        'Cambios en texto, música o timing',
        'Respuesta rápida a tus comentarios',
        'No entregamos hasta que estés 100% satisfecho'
      ]
    },
    {
      numero: '5',
      titulo: 'Recibe tu videocuento',
      descripcion: 'Una vez aprobado, recibes tu videocuento en alta calidad. Formato digital y/o USB según el paquete elegido.',
      icon: '🎁',
      detalles: [
        'Archivo MP4 alta calidad (1080p o 4K)',
        'Envío por email/WeTransfer',
        'USB personalizado (paquetes Premium/Deluxe)',
        'Packaging regalo opcional'
      ]
    }
  ];

  const faqs = [
    {
      pregunta: '¿Cuánto tiempo tarda?',
      respuesta: 'El plazo estándar es de 7-10 días desde que recibes la confirmación del pedido. Ofrecemos servicio express (3-5 días) con coste adicional para casos urgentes.'
    },
    {
      pregunta: '¿Qué pasa si no me gusta el resultado?',
      respuesta: 'Incluimos revisiones en todos nuestros paquetes (1-3 según el paquete). Trabajamos contigo hasta que el videocuento sea exactamente como lo imaginaste. Tu satisfacción es nuestra prioridad.'
    },
    {
      pregunta: '¿Cuántas fotos debo enviar?',
      respuesta: 'Depende del paquete, pero generalmente entre 15-40 fotos. No te preocupes si tienes más o menos, nos adaptamos. La calidad de la historia es más importante que la cantidad de fotos.'
    },
    {
      pregunta: '¿Puedo elegir la música?',
      respuesta: 'Sí. Te ofrecemos una selección de músicas por categorías (emotiva, alegre, romántica, infantil...). También puedes sugerirnos canciones específicas y buscamos alternativas libres de derechos similares.'
    },
    {
      pregunta: '¿En qué formato se entrega?',
      respuesta: 'Todos los videocuentos se entregan en formato digital MP4 de alta calidad (1080p). Los paquetes Premium y Deluxe también incluyen USB personalizado con el vídeo.'
    },
    {
      pregunta: '¿Puedo pedir cambios después de recibir el videocuento?',
      respuesta: 'Las revisiones deben hacerse en la fase de aprobación del preview. Una vez entregado el producto final, cambios adicionales tienen un coste extra de 15€ por revisión.'
    },
    {
      pregunta: '¿Trabajáis en otros idiomas?',
      respuesta: 'Principalmente trabajamos en español. Para otros idiomas (inglés, gallego, asturiano...) consúltanos. Algunos paquetes incluyen subtítulos en segundo idioma.'
    },
    {
      pregunta: '¿Hacéis videocuentos para empresas?',
      respuesta: 'Sí. Ofrecemos paquetes corporativos para eventos de empresa, agradecimientos a empleados, aniversarios corporativos, etc. Contáctanos para presupuesto personalizado.'
    }
  ];

  const [openFaq, setOpenFaq] = React.useState(null);

  return (
    <div className="como-funciona">
      {/* Hero */}
      <section className="como-hero">
        <div className="container">
          <h1>Cómo Funciona</h1>
          <p>Crear tu videocuento personalizado es simple y rápido</p>
        </div>
      </section>

      {/* Proceso */}
      <section className="proceso">
        <div className="container">
          <div className="pasos-timeline">
            {pasos.map((paso, index) => (
              <div key={index} className="paso">
                <div className="paso-numero">
                  <span>{paso.numero}</span>
                </div>
                <div className="paso-content">
                  <div className="paso-icon">{paso.icon}</div>
                  <h3>{paso.titulo}</h3>
                  <p className="paso-descripcion">{paso.descripcion}</p>
                  <ul className="paso-detalles">
                    {paso.detalles.map((detalle, i) => (
                      <li key={i}>✓ {detalle}</li>
                    ))}
                  </ul>
                </div>
                {index < pasos.length - 1 && (
                  <div className="paso-connector"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tiempos y plazos */}
      <section className="tiempos">
        <div className="container">
          <h2>Plazos de Entrega</h2>
          <div className="tiempos-grid">
            <div className="tiempo-card">
              <h3>Estándar</h3>
              <div className="tiempo-dias">7-10 días</div>
              <p>Plazo normal incluido en precio</p>
              <span className="tiempo-precio">Sin coste adicional</span>
            </div>
            <div className="tiempo-card">
              <h3>Semi-Express</h3>
              <div className="tiempo-dias">5-6 días</div>
              <p>Entrega más rápida</p>
              <span className="tiempo-precio">+20€</span>
            </div>
            <div className="tiempo-card highlight">
              <h3>Express</h3>
              <div className="tiempo-dias">3-4 días</div>
              <p>Para casos urgentes</p>
              <span className="tiempo-precio">+40€</span>
            </div>
          </div>
          <p className="tiempos-nota">
            * Los plazos comienzan una vez recibidos todos los materiales (fotos, historia, pago inicial)
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq">
        <div className="container">
          <h2>Preguntas Frecuentes</h2>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${openFaq === index ? 'open' : ''}`}
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <div className="faq-pregunta">
                  <h3>{faq.pregunta}</h3>
                  <span className="faq-toggle">{openFaq === index ? '−' : '+'}</span>
                </div>
                {openFaq === index && (
                  <div className="faq-respuesta">
                    <p>{faq.respuesta}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Garantía */}
      <section className="garantia">
        <div className="container">
          <div className="garantia-content">
            <div className="garantia-icon">🛡️</div>
            <h2>Nuestra Garantía</h2>
            <p>
              Nos comprometemos a crear un videocuento que te emocione. Trabajamos contigo hasta que 
              esté perfecto. Si por alguna razón no estás satisfecho en la fase de preview, 
              te devolvemos tu dinero sin preguntas.
            </p>
            <div className="garantia-features">
              <div className="garantia-feature">
                <span>✓</span>
                <p>Revisiones incluidas</p>
              </div>
              <div className="garantia-feature">
                <span>✓</span>
                <p>Comunicación constante</p>
              </div>
              <div className="garantia-feature">
                <span>✓</span>
                <p>100% personalizado</p>
              </div>
              <div className="garantia-feature">
                <span>✓</span>
                <p>Satisfacción garantizada</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="como-cta">
        <div className="container">
          <h2>¿Listo para empezar?</h2>
          <p>El proceso es simple. Empieza ahora y en pocos días tendrás tu videocuento único.</p>
          <Link to="/pedido" className="btn btn-primary btn-large">
            Crear mi videocuento
          </Link>
          <div className="como-contacto">
            <p>¿Tienes más preguntas?</p>
            <a href="https://wa.me/34XXXXXXXXX" className="contacto-link">
              💬 Escríbenos por WhatsApp
            </a>
            <a href="mailto:tu@email.com" className="contacto-link">
              📧 Envíanos un email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ComoFunciona;
