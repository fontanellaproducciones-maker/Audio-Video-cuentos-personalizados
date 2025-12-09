import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Ejemplos from './pages/Ejemplos';
import ComoFunciona from './pages/ComoFunciona';
import Pedido from './pages/Pedido';
import Confirmacion from './pages/Confirmacion';
import './styles/App.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
}

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/', label: 'Inicio' },
    { to: '/ejemplos', label: 'Ejemplos' },
    { to: '/como-funciona', label: 'Cómo Funciona' },
    { to: '/pedido', label: 'Hacer Pedido', highlight: true }
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">🎬</span>
          <span className="logo-text">Videocuentos Personalizados</span>
        </Link>

        <button 
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.to} className="nav-item">
              <Link 
                to={link.to} 
                className={`nav-link ${link.highlight ? 'highlight' : ''} ${location.pathname === link.to ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Videocuentos Personalizados</h3>
          <p>Creando recuerdos que emocionan para siempre</p>
          <div className="social-links">
            <a href="https://instagram.com/tu_usuario" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              📸
            </a>
            <a href="https://facebook.com/tu_pagina" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              📘
            </a>
            <a href="https://wa.me/34XXXXXXXXX" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              💬
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Enlaces</h4>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/ejemplos">Ejemplos</Link></li>
            <li><Link to="/como-funciona">Cómo Funciona</Link></li>
            <li><Link to="/pedido">Hacer Pedido</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contacto</h4>
          <ul>
            <li>📧 tu@email.com</li>
            <li>📱 +34 XXX XXX XXX</li>
            <li>📍 Asturias, España</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Horario</h4>
          <p>Lunes - Viernes: 9:00 - 20:00</p>
          <p>Sábados: 10:00 - 14:00</p>
          <p>Respuesta en menos de 2 horas</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 Videocuentos Personalizados. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ejemplos" element={<Ejemplos />} />
            <Route path="/como-funciona" element={<ComoFunciona />} />
            <Route path="/pedido" element={<Pedido />} />
            <Route path="/confirmacion" element={<Confirmacion />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
