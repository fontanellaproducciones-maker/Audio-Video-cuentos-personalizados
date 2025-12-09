import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Confirmacion.css';

function Confirmacion() {
  const navigate = useNavigate();
  const [pedidoData, setPedidoData] = useState(null);
  const [metodoPago, setMetodoPago] = useState('');
  const [pagoCompletado, setPagoCompletado] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem('pedidoData');
    if (data) {
      setPedidoData(JSON.parse(data));
    } else {
      // Si no hay datos, redirigir al formulario
      navigate('/pedido');
    }
  }, [navigate]);

  if (!pedidoData) {
    return <div className="loading">Cargando...</div>;
  }

  const senalPago = (pedidoData.total / 2).toFixed(2);
  const restoPago = (pedidoData.total / 2).toFixed(2);

  const handlePayPalPayment = () => {
    // En producción, aquí se integraría con PayPal API
    // Por ahora, simulamos el proceso
    alert('Redirigiendo a PayPal...');
    // window.open para abrir PayPal en nueva ventana
    setTimeout(() => {
      setPagoCompletado(true);
      enviarConfirmacion();
    }, 2000);
  };

  const enviarConfirmacion = async () => {
    // Aquí se enviaría el email de confirmación
    // Usando EmailJS o servicio similar
    const emailData = {
      to_email: pedidoData.email,
      to_name: pedidoData.nombre,
      pedido_id: generatePedidoId(),
      total: pedidoData.total,
      senal: senalPago
    };

    // Simulación de envío
    console.log('Enviando confirmación:', emailData);
  };

  const generatePedidoId = () => {
    return 'VC-' + Date.now().toString(36).toUpperCase();
  };

  const copiarAlPortapapeles = (texto) => {
    navigator.clipboard.writeText(texto);
    alert('Copiado al portapapeles');
  };

  if (pagoCompletado) {
    return (
      <div className="confirmacion">
        <div className="success-container">
          <div className="success-icon">✅</div>
          <h1>¡Pedido Recibido!</h1>
          <p className="success-message">
            Tu pedido ha sido registrado correctamente. Te hemos enviado un email a <strong>{pedidoData.email}</strong> con todos los detalles.
          </p>
          
          <div className="pedido-numero">
            <p>Número de pedido:</p>
            <h2>{generatePedidoId()}</h2>
          </div>

          <div className="next-steps">
            <h3>Próximos pasos:</h3>
            <ol>
              <li>Recibirás un email de confirmación en los próximos minutos</li>
              <li>Revisaremos toda la información y las fotos enviadas</li>
              <li>Te contactaremos en 24-48h para confirmar detalles</li>
              <li>Comenzaremos a crear tu videocuento único</li>
              <li>Te enviaremos un preview para tu aprobación</li>
              <li>Una vez aprobado, recibirás el videocuento final</li>
            </ol>
          </div>

          <div className="success-actions">
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/')}
            >
              Volver al inicio
            </button>
            <a 
              href={`https://wa.me/34XXXXXXXXX?text=Hola, acabo de hacer un pedido ${generatePedidoId()}`}
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contactar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="confirmacion">
      <div className="confirmacion-container">
        <h1>Confirma tu pedido y realiza el pago</h1>
        
        <div className="confirmacion-layout">
          {/* Resumen del pedido */}
          <div className="resumen-pedido">
            <h2>Resumen de tu pedido</h2>
            
            <div className="resumen-item">
              <span>Paquete {pedidoData.paquete}</span>
              <span>{pedidoData.total - (pedidoData.entregaExpres ? 40 : 0) - (pedidoData.subtitulos ? 25 : 0) - (pedidoData.packagingPremium ? 20 : 0)}€</span>
            </div>
            
            {pedidoData.entregaExpres && (
              <div className="resumen-item">
                <span>Entrega Express</span>
                <span>+40€</span>
              </div>
            )}
            
            {pedidoData.subtitulos && (
              <div className="resumen-item">
                <span>Subtítulos</span>
                <span>+25€</span>
              </div>
            )}
            
            {pedidoData.packagingPremium && (
              <div className="resumen-item">
                <span>Packaging Premium</span>
                <span>+20€</span>
              </div>
            )}
            
            <div className="resumen-total">
              <span>Total</span>
              <span>{pedidoData.total}€</span>
            </div>

            <div className="pago-split">
              <div className="pago-split-item">
                <span>Señal (50%) - Ahora</span>
                <strong>{senalPago}€</strong>
              </div>
              <div className="pago-split-item">
                <span>Resto (50%) - Al aprobar preview</span>
                <strong>{restoPago}€</strong>
              </div>
            </div>
          </div>

          {/* Métodos de pago */}
          <div className="metodos-pago">
            <h2>Selecciona método de pago</h2>
            <p className="pago-note">Solo pagas el 50% ahora. El resto lo pagas cuando apruebes el videocuento.</p>

            <div className="pago-opciones">
              {/* PayPal */}
              <div 
                className={`pago-opcion ${metodoPago === 'paypal' ? 'selected' : ''}`}
                onClick={() => setMetodoPago('paypal')}
              >
                <div className="pago-header">
                  <input 
                    type="radio" 
                    name="metodoPago" 
                    value="paypal"
                    checked={metodoPago === 'paypal'}
                    onChange={() => setMetodoPago('paypal')}
                  />
                  <span className="pago-icon">💳</span>
                  <span className="pago-nombre">PayPal / Tarjeta</span>
                </div>
                <p className="pago-descripcion">Pago seguro con PayPal o tarjeta de crédito/débito</p>
              </div>

              {/* Bizum */}
              <div 
                className={`pago-opcion ${metodoPago === 'bizum' ? 'selected' : ''}`}
                onClick={() => setMetodoPago('bizum')}
              >
                <div className="pago-header">
                  <input 
                    type="radio" 
                    name="metodoPago" 
                    value="bizum"
                    checked={metodoPago === 'bizum'}
                    onChange={() => setMetodoPago('bizum')}
                  />
                  <span className="pago-icon">📱</span>
                  <span className="pago-nombre">Bizum</span>
                </div>
                <p className="pago-descripcion">Pago instantáneo desde tu móvil</p>
              </div>

              {/* Transferencia */}
              <div 
                className={`pago-opcion ${metodoPago === 'transferencia' ? 'selected' : ''}`}
                onClick={() => setMetodoPago('transferencia')}
              >
                <div className="pago-header">
                  <input 
                    type="radio" 
                    name="metodoPago" 
                    value="transferencia"
                    checked={metodoPago === 'transferencia'}
                    onChange={() => setMetodoPago('transferencia')}
                  />
                  <span className="pago-icon">🏦</span>
                  <span className="pago-nombre">Transferencia Bancaria</span>
                </div>
                <p className="pago-descripcion">Transferencia directa a nuestra cuenta</p>
              </div>
            </div>

            {/* Instrucciones de pago según método */}
            {metodoPago && (
              <div className="pago-instrucciones">
                {metodoPago === 'paypal' && (
                  <div className="instrucciones-content">
                    <h3>Pago con PayPal / Tarjeta</h3>
                    <p>Al hacer clic en el botón, serás redirigido a PayPal para completar el pago de forma segura.</p>
                    <p className="amount-to-pay">Importe a pagar ahora: <strong>{senalPago}€</strong></p>
                    
                    <button 
                      className="btn btn-paypal"
                      onClick={handlePayPalPayment}
                    >
                      <span>Pagar con PayPal</span>
                    </button>
                    
                    <p className="secure-note">🔒 Pago 100% seguro. No guardamos datos de tu tarjeta.</p>
                    
                    {/* En producción, aquí iría el botón real de PayPal */}
                    {/* 
                    <div id="paypal-button-container"></div>
                    Script de PayPal SDK
                    */}
                  </div>
                )}

                {metodoPago === 'bizum' && (
                  <div className="instrucciones-content">
                    <h3>Pago con Bizum</h3>
                    <div className="bizum-info">
                      <p><strong>Teléfono Bizum:</strong></p>
                      <div className="copy-field">
                        <input 
                          type="text" 
                          value="+34 XXX XXX XXX" 
                          readOnly 
                        />
                        <button onClick={() => copiarAlPortapapeles('+34XXXXXXXXX')}>
                          📋 Copiar
                        </button>
                      </div>
                      
                      <p><strong>Importe:</strong></p>
                      <div className="copy-field">
                        <input 
                          type="text" 
                          value={`${senalPago}€`} 
                          readOnly 
                        />
                        <button onClick={() => copiarAlPortapapeles(senalPago)}>
                          📋 Copiar
                        </button>
                      </div>

                      <p><strong>Concepto:</strong></p>
                      <div className="copy-field">
                        <input 
                          type="text" 
                          value={`Videocuento ${pedidoData.nombre}`} 
                          readOnly 
                        />
                        <button onClick={() => copiarAlPortapapeles(`Videocuento ${pedidoData.nombre}`)}>
                          📋 Copiar
                        </button>
                      </div>
                    </div>

                    <div className="instrucciones-pasos">
                      <h4>Pasos:</h4>
                      <ol>
                        <li>Abre tu app de banca móvil</li>
                        <li>Selecciona Bizum</li>
                        <li>Envía <strong>{senalPago}€</strong> al número <strong>+34 XXX XXX XXX</strong></li>
                        <li>Pon como concepto: <strong>Videocuento {pedidoData.nombre}</strong></li>
                        <li>Una vez enviado, haz clic en "He realizado el pago"</li>
                      </ol>
                    </div>

                    <button 
                      className="btn btn-primary btn-large"
                      onClick={() => {
                        setPagoCompletado(true);
                        enviarConfirmacion();
                      }}
                    >
                      He realizado el pago por Bizum
                    </button>
                  </div>
                )}

                {metodoPago === 'transferencia' && (
                  <div className="instrucciones-content">
                    <h3>Pago por Transferencia Bancaria</h3>
                    <div className="transferencia-info">
                      <p><strong>Titular:</strong></p>
                      <div className="copy-field">
                        <input 
                          type="text" 
                          value="ISABEL FERNÁNDEZ" 
                          readOnly 
                        />
                        <button onClick={() => copiarAlPortapapeles('ISABEL FERNÁNDEZ')}>
                          📋 Copiar
                        </button>
                      </div>

                      <p><strong>IBAN:</strong></p>
                      <div className="copy-field">
                        <input 
                          type="text" 
                          value="ES00 0000 0000 0000 0000 0000" 
                          readOnly 
                        />
                        <button onClick={() => copiarAlPortapapeles('ES00000000000000000000')}>
                          📋 Copiar
                        </button>
                      </div>

                      <p><strong>BIC/SWIFT:</strong></p>
                      <div className="copy-field">
                        <input 
                          type="text" 
                          value="XXXXXXXXXX" 
                          readOnly 
                        />
                        <button onClick={() => copiarAlPortapapeles('XXXXXXXXXX')}>
                          📋 Copiar
                        </button>
                      </div>

                      <p><strong>Importe:</strong></p>
                      <div className="copy-field">
                        <input 
                          type="text" 
                          value={`${senalPago}€`} 
                          readOnly 
                        />
                        <button onClick={() => copiarAlPortapapeles(senalPago)}>
                          📋 Copiar
                        </button>
                      </div>

                      <p><strong>Concepto:</strong></p>
                      <div className="copy-field">
                        <input 
                          type="text" 
                          value={`Videocuento ${pedidoData.nombre}`} 
                          readOnly 
                        />
                        <button onClick={() => copiarAlPortapapeles(`Videocuento ${pedidoData.nombre}`)}>
                          📋 Copiar
                        </button>
                      </div>
                    </div>

                    <div className="alert alert-info">
                      ℹ️ Las transferencias pueden tardar 1-2 días laborables en procesarse. 
                      Tu pedido se activará cuando recibamos el pago.
                    </div>

                    <button 
                      className="btn btn-primary btn-large"
                      onClick={() => {
                        setPagoCompletado(true);
                        enviarConfirmacion();
                      }}
                    >
                      He realizado la transferencia
                    </button>
                  </div>
                )}
              </div>
            )}

            {!metodoPago && (
              <div className="selecciona-metodo">
                <p>👆 Selecciona un método de pago para continuar</p>
              </div>
            )}
          </div>
        </div>

        {/* Ayuda */}
        <div className="ayuda-pago">
          <h3>¿Necesitas ayuda con el pago?</h3>
          <p>
            Si tienes alguna duda o problema, contáctanos:
          </p>
          <div className="ayuda-contactos">
            <a 
              href="https://wa.me/34XXXXXXXXX?text=Necesito ayuda con mi pedido"
              className="ayuda-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              💬 WhatsApp
            </a>
            <a 
              href="mailto:tu@email.com?subject=Ayuda con pedido"
              className="ayuda-link"
            >
              📧 Email
            </a>
            <a 
              href="tel:+34XXXXXXXXX"
              className="ayuda-link"
            >
              📞 Teléfono
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Confirmacion;
