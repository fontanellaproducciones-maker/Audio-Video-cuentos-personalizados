import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-subtitle">Transforma tus recuerdos en</span>
            Videocuentos que emocionan
          </h1>
          <p className="hero-description">
            Historias únicas, totalmente personalizadas con tus fotos, música y narración.
            El regalo que guardará para siempre.
          </p>
          <div className="hero-buttons">
            <Link to="/pedido" className="btn btn-primary">
              Crear mi videocuento
            </Link>
            <Link to="/ejemplos" className="btn btn-secondary">
              Ver ejemplos
            </Link>
          </div>
        </div>
        
        {/* Video de fondo (puedes reemplazar con tu vídeo) */}
        <div className="hero-video">
          <div className="video-placeholder">
            🎬
            <p>Aquí irá tu vídeo de presentación</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">¿Por qué un videocuento personalizado?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Totalmente Único</h3>
              <p>Cada videocuento es creado desde cero. Tu historia, tus fotos, tu música. Irrepetible.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">❤️</div>
              <h3>Emociona de Verdad</h3>
              <p>No es solo un regalo, es una experiencia emotiva que se guardará para siempre.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Producción Profesional</h3>
              <p>Edición cuidada, música seleccionada, locución profesional. Calidad cinematográfica.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎁</div>
              <h3>Para Cualquier Ocasión</h3>
              <p>Bodas, bebés, cumpleaños, aniversarios, abuelos... Cualquier momento especial.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Occasions Section */}
      <section className="occasions">
        <div className="container">
          <h2 className="section-title">Perfecto para...</h2>
          <div className="occasions-grid">
            <div className="occasion-card">
              <div className="occasion-image">👶</div>
              <h3>Bebés</h3>
              <p>Nacimientos, bautizos, primer año. Su historia desde el principio.</p>
            </div>
            <div className="occasion-card">
              <div className="occasion-image">💑</div>
              <h3>Bodas</h3>
              <p>Vuestra historia de amor. Agradecimiento a invitados. Petición de mano.</p>
            </div>
            <div className="occasion-card">
              <div className="occasion-image">🎂</div>
              <h3>Cumpleaños</h3>
              <p>Celebra años de vida. Momentos especiales. Para niños y adultos.</p>
            </div>
            <div className="occasion-card">
              <div className="occasion-image">👴</div>
              <h3>Abuelos</h3>
              <p>Su vida en imágenes. Recuerdos con nietos. Les emociona profundamente.</p>
            </div>
            <div className="occasion-card">
              <div className="occasion-image">💍</div>
              <h3>Aniversarios</h3>
              <p>Años juntos. Renovación de votos. Historia de pareja.</p>
            </div>
            <div className="occasion-card">
              <div className="occasion-image">🎓</div>
              <h3>Graduaciones</h3>
              <p>Etapa académica. Logros. Inicio de nueva aventura.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">Lo que dicen nuestros clientes</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "Regalé el videocuento a mi madre por su 70 cumpleaños. Lloró de emoción. 
                Lo ha visto más de 20 veces. El mejor regalo que le he hecho en mi vida."
              </p>
              <p className="testimonial-author">- María, Oviedo</p>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "Creamos un videocuento de agradecimiento para los invitados de nuestra boda. 
                Fue el detalle más comentado. Muchos nos escribieron emocionados."
              </p>
              <p className="testimonial-author">- Carlos y Laura, Gijón</p>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "El videocuento del primer año de mi hijo es un tesoro. Ver su evolución 
                mes a mes con música y narración... No tiene precio."
              </p>
              <p className="testimonial-author">- Ana, Avilés</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="pricing-preview">
        <div className="container">
          <h2 className="section-title">Nuestros Paquetes</h2>
          <div className="pricing-grid">
            <div className="price-card">
              <h3>Especial</h3>
              <div className="price">
                <span className="price-amount">45-60€</span>
              </div>
              <ul className="price-features">
                <li>✓ Videocuento 3-5 minutos</li>
                <li>✓ Historia personalizada</li>
                <li>✓ 15-20 imágenes</li>
                <li>✓ Música de biblioteca</li>
                <li>✓ 1 revisión incluida</li>
                <li>✓ Entrega digital</li>
              </ul>
              <Link to="/pedido" className="btn btn-outline">Pedir ahora</Link>
            </div>
            
            <div className="price-card featured">
              <div className="popular-badge">MÁS POPULAR</div>
              <h3>Premium</h3>
              <div className="price">
                <span className="price-amount">80-100€</span>
              </div>
              <ul className="price-features">
                <li>✓ Videocuento 5-8 minutos</li>
                <li>✓ Historia extensa personalizada</li>
                <li>✓ 25-30 imágenes</li>
                <li>✓ Música personalizada</li>
                <li>✓ Locución profesional</li>
                <li>✓ 2 revisiones incluidas</li>
                <li>✓ Entrega digital + USB</li>
              </ul>
              <Link to="/pedido" className="btn btn-primary">Pedir ahora</Link>
            </div>
            
            <div className="price-card">
              <h3>Deluxe</h3>
              <div className="price">
                <span className="price-amount">130-160€</span>
              </div>
              <ul className="price-features">
                <li>✓ Videocuento 8-12 minutos</li>
                <li>✓ Historia completa</li>
                <li>✓ 40+ imágenes</li>
                <li>✓ Música exclusiva</li>
                <li>✓ Locución estudio</li>
                <li>✓ Animaciones especiales</li>
                <li>✓ 3 revisiones</li>
                <li>✓ Packaging premium</li>
              </ul>
              <Link to="/pedido" className="btn btn-outline">Pedir ahora</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>¿Listo para crear tu videocuento?</h2>
          <p>El proceso es simple y rápido. En 7-10 días tendrás tu regalo único.</p>
          <Link to="/pedido" className="btn btn-primary btn-large">
            Empezar ahora
          </Link>
          <p className="cta-note">
            ¿Tienes dudas? <a href="https://wa.me/34XXXXXXXXX">Escríbenos por WhatsApp</a>
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;
