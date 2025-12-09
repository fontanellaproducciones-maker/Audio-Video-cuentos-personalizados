import React, { useState } from 'react';
import { Play, X, Mail, MessageCircle, Package, FileText, CreditCard } from 'lucide-react';
import CONFIG from './config';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const color = CONFIG.colores.principal;

  const navegarA = (pagina) => {
    setCurrentPage(pagina);
    window.scrollTo(0, 0);
  };

  const PaginaInicio = () => (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pb-20">
      <div className="relative h-[45vh] overflow-hidden">
        <img 
          src={CONFIG.imagenPortada.url}
          alt="Cuentos personalizados"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60"></div>
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white/90 p-3 rounded-2xl">
              <span className="text-3xl">🎁</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">{CONFIG.negocio.nombre.split(' ')[0]}</h1>
              <h2 className="text-xl font-bold">{CONFIG.negocio.nombre.split(' ')[1]}</h2>
            </div>
          </div>
          <p className="text-sm text-white/90 font-medium">{CONFIG.negocio.subtitulo}</p>
        </div>
      </div>

      <div className="px-6 py-8">
        <div className="text-center mb-8">
          <h3 className={`text-${color}-600 font-bold text-lg mb-3 uppercase tracking-wide`}>
            {CONFIG.negocio.eslogan}
          </h3>
          <p className="text-gray-600 italic text-base">{CONFIG.negocio.frase}</p>
        </div>

        <div className="space-y-3 mb-8">
          <button onClick={() => navegarA('productos')} className={`w-full bg-${color}-600 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform`}>
            📚 Ver Nuestros Productos
          </button>
          <button onClick={() => navegarA('formulario')} className={`w-full bg-${color}-600 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform`}>
            📝 Cómo realizar un pedido
          </button>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-center mb-4">Contacto directo</h3>
          <a href={`mailto:${CONFIG.negocio.email}`} className={`block w-full bg-${color}-600 text-white py-4 rounded-2xl font-semibold text-center mb-3 flex items-center justify-center gap-2 active:scale-95 transition-transform`}>
            <Mail className="w-5 h-5" /> Email
          </a>
          <a href={`https://wa.me/${CONFIG.negocio.telefono}?text=${encodeURIComponent(CONFIG.negocio.whatsappMensaje)}`} className="block w-full bg-green-500 text-white py-4 rounded-2xl font-semibold text-center flex items-center justify-center gap-2 active:scale-95 transition-transform">
            <MessageCircle className="w-5 h-5" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );

  const PaginaProductos = () => (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className={`bg-${color}-600 text-white p-6 sticky top-0 z-10 shadow-lg`}>
        <button onClick={() => navegarA('home')} className="mb-3">← Volver</button>
        <h1 className="text-2xl font-bold">Productos</h1>
      </div>
      <div className="p-4 space-y-4">
        {CONFIG.productos.map((producto) => (
          <div key={producto.id} className={`bg-white rounded-3xl p-6 shadow-md ${producto.destacado ? 'ring-4 ring-yellow-400' : ''}`}>
            {producto.destacado && <div className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full inline-block mb-3">⭐ MÁS POPULAR</div>}
            <div className="flex items-start gap-4">
              <div className="text-5xl">{producto.icono}</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{producto.nombre}</h3>
                <p className="text-gray-600 text-sm mb-3 leading-relaxed">{producto.descripcion}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-${color}-600 font-bold text-lg`}>{producto.precioTexto}</span>
                  <button onClick={() => navegarA('formulario')} className={`bg-${color}-600 text-white px-6 py-2 rounded-full text-sm font-semibold active:scale-95 transition-transform`}>Pedir</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="p-6 text-center">
        <button onClick={() => navegarA('formulario')} className={`w-full bg-${color}-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-transform`}>Hacer mi Pedido Ahora</button>
      </div>
    </div>
  );

  const PaginaEjemplos = () => {
    const ejemplos = [...CONFIG.ejemplosVideos.map(v => ({...v, tipo: 'Video'})), ...CONFIG.ejemplosAudios.map(a => ({...a, tipo: 'Audio'}))];
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <div className={`bg-${color}-600 text-white p-6 sticky top-0 z-10 shadow-lg`}>
          <button onClick={() => navegarA('home')} className="mb-3">← Volver</button>
          <h1 className="text-2xl font-bold">Ejemplos</h1>
        </div>
        <div className="p-4 space-y-4">
          {ejemplos.map((ejemplo) => (
            <div key={ejemplo.id} onClick={() => setSelectedVideo(ejemplo)} className="bg-white rounded-3xl overflow-hidden shadow-md active:scale-95 transition-transform">
              <div className="relative">
                <img src={ejemplo.thumbnail} alt={ejemplo.titulo} className="w-full h-48 object-cover" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="bg-white/90 rounded-full p-4">
                    <Play className="w-8 h-8 text-blue-600" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute top-3 right-3 bg-black/70 text-white px-3 py-1 rounded-full text-sm">{ejemplo.duracion}</div>
                <div className={`absolute top-3 left-3 bg-${color}-600 text-white px-3 py-1 rounded-full text-xs font-bold`}>{ejemplo.tipo}</div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-900">{ejemplo.titulo}</h3>
                <p className="text-sm text-gray-500 mt-1">Toca para ver el ejemplo completo</p>
              </div>
            </div>
          ))}
        </div>
        {selectedVideo && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setSelectedVideo(null)}>
            <div className="relative w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setSelectedVideo(null)} className="absolute -top-12 right-0 text-white"><X className="w-8 h-8" /></button>
              <div className="bg-white rounded-3xl overflow-hidden">
                <div className="aspect-video bg-gray-900 flex items-center justify-center">
                  <p className="text-white text-center px-4">Video: {selectedVideo.titulo}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const PaginaFormulario = () => (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className={`bg-${color}-600 text-white p-6 sticky top-0 z-10 shadow-lg`}>
        <button onClick={() => navegarA('home')} className="mb-3">← Volver</button>
        <h1 className="text-2xl font-bold">Hacer un Pedido</h1>
      </div>
      <div className="p-6">
        <div className="bg-blue-50 rounded-2xl p-6 mb-6">
          <h2 className="font-bold text-lg mb-3 text-gray-900">📋 Cómo hacer tu pedido:</h2>
          <ol className="space-y-3 text-sm text-gray-700">
            {CONFIG.formulario.instrucciones.map((inst, i) => (
              <li key={i} className="flex gap-3">
                <span className={`font-bold text-${color}-600`}>{i+1}.</span>
                <span>{inst}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-6">
          <iframe src={CONFIG.formulario.url} className="w-full border-0" style={{ minHeight: '800px' }} title="Formulario de pedido" />
        </div>
        <button onClick={() => navegarA('pago')} className={`w-full bg-${color}-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-transform`}>Continuar al Pago →</button>
      </div>
    </div>
  );

  const PaginaPago = () => {
    const [metodoPago, setMetodoPago] = useState('');
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <div className={`bg-${color}-600 text-white p-6 sticky top-0 z-10 shadow-lg`}>
          <button onClick={() => navegarA('formulario')} className="mb-3">← Volver</button>
          <h1 className="text-2xl font-bold">Pago</h1>
        </div>
        <div className="p-6">
          <h2 className="text-xl font-bold mb-6 text-gray-900">Selecciona método de pago</h2>
          <div className="space-y-3 mb-8">
            {CONFIG.pago.bizum.activo && (
              <div onClick={() => setMetodoPago('bizum')} className={`bg-white rounded-2xl p-6 border-2 transition-all active:scale-95 ${metodoPago === 'bizum' ? `border-${color}-600 bg-${color}-50` : 'border-gray-200'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MessageCircle className={`w-6 h-6 text-${color}-600`} />
                    <div>
                      <h3 className="font-bold text-gray-900">Bizum</h3>
                      <p className="text-sm text-gray-600">Pago instantáneo</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {CONFIG.pago.transferencia.activo && (
              <div onClick={() => setMetodoPago('transferencia')} className={`bg-white rounded-2xl p-6 border-2 transition-all active:scale-95 ${metodoPago === 'transferencia' ? `border-${color}-600 bg-${color}-50` : 'border-gray-200'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className={`w-6 h-6 text-${color}-600`} />
                    <div>
                      <h3 className="font-bold text-gray-900">Transferencia</h3>
                      <p className="text-sm text-gray-600">Bancaria</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          {metodoPago === 'bizum' && (
            <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
              <h3 className="font-bold text-lg mb-4 text-gray-900">💳 Pagar con Bizum</h3>
              <p className="text-gray-700 mb-3">Envía el pago a:</p>
              <div className="bg-blue-50 p-4 rounded-xl text-center mb-4">
                <p className={`text-3xl font-bold text-${color}-600`}>{CONFIG.pago.bizum.numero}</p>
              </div>
              <p className="text-sm text-gray-600 mb-4"><strong>Concepto:</strong> {CONFIG.pago.bizum.concepto}</p>
              <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-4">
                <p className="text-sm text-yellow-800">{CONFIG.pago.mensajeSenal}</p>
              </div>
            </div>
          )}
          {metodoPago === 'transferencia' && (
            <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
              <h3 className="font-bold text-lg mb-4 text-gray-900">🏦 Transferencia Bancaria</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-600">Titular:</p>
                  <p className="font-semibold text-gray-900">{CONFIG.pago.transferencia.titular}</p>
                </div>
                <div>
                  <p className="text-gray-600">IBAN:</p>
                  <div className="bg-blue-50 p-3 rounded-xl font-mono text-xs">{CONFIG.pago.transferencia.iban}</div>
                </div>
              </div>
              <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-4 mt-4">
                <p className="text-sm text-yellow-800">{CONFIG.pago.mensajeSenal}</p>
              </div>
            </div>
          )}
          {metodoPago && (
            <button onClick={() => { alert('¡Pedido confirmado!'); window.open(`https://wa.me/${CONFIG.negocio.telefono}`, '_blank'); }} className="w-full bg-green-500 text-white py-4 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-transform">Confirmar Pedido</button>
          )}
        </div>
      </div>
    );
  };

  const NavegacionInferior = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        <button onClick={() => navegarA('home')} className={`flex flex-col items-center justify-center flex-1 h-full ${currentPage === 'home' ? `text-${color}-600` : 'text-gray-500'}`}>
          <Package className="w-6 h-6" />
          <span className="text-xs mt-1">Inicio</span>
        </button>
        <button onClick={() => navegarA('productos')} className={`flex flex-col items-center justify-center flex-1 h-full ${currentPage === 'productos' ? `text-${color}-600` : 'text-gray-500'}`}>
          <FileText className="w-6 h-6" />
          <span className="text-xs mt-1">Productos</span>
        </button>
        <button onClick={() => navegarA('ejemplos')} className={`flex flex-col items-center justify-center flex-1 h-full ${currentPage === 'ejemplos' ? `text-${color}-600` : 'text-gray-500'}`}>
          <Play className="w-6 h-6" />
          <span className="text-xs mt-1">Ejemplos</span>
        </button>
        <button onClick={() => navegarA('formulario')} className={`flex flex-col items-center justify-center flex-1 h-full ${currentPage === 'formulario' ? `text-${color}-600` : 'text-gray-500'}`}>
          <CreditCard className="w-6 h-6" />
          <span className="text-xs mt-1">Pedidos</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white max-w-md mx-auto relative">
      {currentPage === 'home' && <PaginaInicio />}
      {currentPage === 'productos' && <PaginaProductos />}
      {currentPage === 'ejemplos' && <PaginaEjemplos />}
      {currentPage === 'formulario' && <PaginaFormulario />}
      {currentPage === 'pago' && <PaginaPago />}
      <NavegacionInferior />
      <a href={`https://wa.me/${CONFIG.negocio.telefono}?text=${encodeURIComponent(CONFIG.negocio.whatsappMensaje)}`} className="fixed bottom-20 right-4 bg-green-500 text-white p-4 rounded-full shadow-2xl z-50 active:scale-90 transition-transform">
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}
