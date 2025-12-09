import React, { useState } from 'react';
import '../styles/Ejemplos.css';

function Ejemplos() {
  const [activeTab, setActiveTab] = useState('videos');
  const [selectedItem, setSelectedItem] = useState(null);

  // Aquí añadirás tus URLs reales de YouTube, audios, etc.
  const ejemplosVideos = [
    {
      id: 1,
      title: 'Videocuento Bebé - Primer Año',
      thumbnail: 'https://via.placeholder.com/400x300/FFB6C1/FFFFFF?text=Bebe+Ejemplo',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Reemplaza con tu URL
      description: 'Historia del primer año de vida de un bebé con fotos mes a mes.',
      duration: '5:32'
    },
    {
      id: 2,
      title: 'Videocuento Boda - Nuestra Historia',
      thumbnail: 'https://via.placeholder.com/400x300/E6E6FA/FFFFFF?text=Boda+Ejemplo',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'Historia de amor de una pareja desde que se conocieron hasta la boda.',
      duration: '7:15'
    },
    {
      id: 3,
      title: 'Videocuento Abuelos - Gracias por Todo',
      thumbnail: 'https://via.placeholder.com/400x300/F0E68C/FFFFFF?text=Abuelos+Ejemplo',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'Recopilatorio emotivo de momentos con los abuelos.',
      duration: '6:20'
    },
    {
      id: 4,
      title: 'Videocuento Cumpleaños - 40 Años de Vida',
      thumbnail: 'https://via.placeholder.com/400x300/98FB98/FFFFFF?text=Cumpleanos+Ejemplo',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'Repaso de 40 años de vida con anécdotas y fotos de cada etapa.',
      duration: '8:45'
    }
  ];

  const ejemplosAudios = [
    {
      id: 1,
      title: 'Narración Estilo Infantil',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Reemplaza
      description: 'Ejemplo de locución dulce y animada para cuentos infantiles.',
      duration: '2:30'
    },
    {
      id: 2,
      title: 'Narración Estilo Emotivo',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
      description: 'Locución emotiva y cálida perfecta para historias familiares.',
      duration: '3:15'
    },
    {
      id: 3,
      title: 'Narración Estilo Romántico',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
      description: 'Voz suave y romántica ideal para bodas y parejas.',
      duration: '2:45'
    }
  ];

  const ejemplosFotos = [
    {
      id: 1,
      src: 'https://via.placeholder.com/600x400/FFB6C1/FFFFFF?text=Frame+1',
      title: 'Frame de videocuento bebé',
      description: 'Ejemplo de composición con fotos del bebé'
    },
    {
      id: 2,
      src: 'https://via.placeholder.com/600x400/E6E6FA/FFFFFF?text=Frame+2',
      title: 'Frame de videocuento boda',
      description: 'Ejemplo de transición elegante'
    },
    {
      id: 3,
      src: 'https://via.placeholder.com/600x400/F0E68C/FFFFFF?text=Frame+3',
      title: 'Frame con texto',
      description: 'Ejemplo de integración de texto emotivo'
    },
    {
      id: 4,
      src: 'https://via.placeholder.com/600x400/98FB98/FFFFFF?text=Frame+4',
      title: 'Frame collage',
      description: 'Ejemplo de múltiples fotos integradas'
    },
    {
      id: 5,
      src: 'https://via.placeholder.com/600x400/DDA0DD/FFFFFF?text=Frame+5',
      title: 'Frame con efectos',
      description: 'Ejemplo de efectos y filtros'
    },
    {
      id: 6,
      src: 'https://via.placeholder.com/600x400/87CEEB/FFFFFF?text=Frame+6',
      title: 'Frame timeline',
      description: 'Ejemplo de línea temporal'
    }
  ];

  const openModal = (item) => {
    setSelectedItem(item);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  return (
    <div className="ejemplos">
      <section className="ejemplos-hero">
        <div className="container">
          <h1>Ejemplos de Nuestros Videocuentos</h1>
          <p>Descubre la calidad y emotividad de nuestros trabajos</p>
        </div>
      </section>

      <section className="ejemplos-content">
        <div className="container">
          {/* Tabs */}
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'videos' ? 'active' : ''}`}
              onClick={() => setActiveTab('videos')}
            >
              🎬 Vídeos Completos
            </button>
            <button 
              className={`tab ${activeTab === 'audios' ? 'active' : ''}`}
              onClick={() => setActiveTab('audios')}
            >
              🎙️ Audios y Narraciones
            </button>
            <button 
              className={`tab ${activeTab === 'fotos' ? 'active' : ''}`}
              onClick={() => setActiveTab('fotos')}
            >
              📸 Frames y Composiciones
            </button>
          </div>

          {/* Content */}
          <div className="tab-content">
            {/* Videos Tab */}
            {activeTab === 'videos' && (
              <div className="videos-grid">
                {ejemplosVideos.map((video) => (
                  <div key={video.id} className="video-card" onClick={() => openModal(video)}>
                    <div className="video-thumbnail">
                      <img src={video.thumbnail} alt={video.title} />
                      <div className="play-button">▶️</div>
                      <div className="video-duration">{video.duration}</div>
                    </div>
                    <div className="video-info">
                      <h3>{video.title}</h3>
                      <p>{video.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Audios Tab */}
            {activeTab === 'audios' && (
              <div className="audios-list">
                {ejemplosAudios.map((audio) => (
                  <div key={audio.id} className="audio-card">
                    <div className="audio-icon">🎙️</div>
                    <div className="audio-info">
                      <h3>{audio.title}</h3>
                      <p>{audio.description}</p>
                      <p className="audio-duration">⏱️ {audio.duration}</p>
                    </div>
                    <div className="audio-player">
                      <audio controls>
                        <source src={audio.audioUrl} type="audio/mpeg" />
                        Tu navegador no soporta el elemento de audio.
                      </audio>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Fotos Tab */}
            {activeTab === 'fotos' && (
              <div className="fotos-grid">
                {ejemplosFotos.map((foto) => (
                  <div key={foto.id} className="foto-card" onClick={() => openModal(foto)}>
                    <img src={foto.src} alt={foto.title} />
                    <div className="foto-overlay">
                      <h3>{foto.title}</h3>
                      <p>{foto.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Call to Action */}
          <div className="ejemplos-cta">
            <h2>¿Te gustó lo que viste?</h2>
            <p>Crea tu propio videocuento personalizado ahora</p>
            <a href="/pedido" className="btn btn-primary btn-large">
              Hacer mi pedido
            </a>
          </div>
        </div>
      </section>

      {/* Modal for videos and photos */}
      {selectedItem && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            {selectedItem.videoUrl ? (
              <div className="modal-video">
                <iframe
                  width="100%"
                  height="500"
                  src={selectedItem.videoUrl}
                  title={selectedItem.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
                <h3>{selectedItem.title}</h3>
                <p>{selectedItem.description}</p>
              </div>
            ) : (
              <div className="modal-image">
                <img src={selectedItem.src} alt={selectedItem.title} />
                <h3>{selectedItem.title}</h3>
                <p>{selectedItem.description}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Ejemplos;
