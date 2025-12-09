import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Pedido.css';

function Pedido() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Paso 1: Tipo de videocuento
    tipoEvento: '',
    paquete: '',
    
    // Paso 2: Datos personales
    nombre: '',
    email: '',
    telefono: '',
    
    // Paso 3: Detalles del videocuento
    personaHomenaje: '',
    fechaEvento: '',
    historia: '',
    momentosEspeciales: '',
    musicaPreferencia: '',
    estiloNarracion: '',
    
    // Paso 4: Fotos (archivos)
    fotos: [],
    
    // Paso 5: Opciones adicionales
    entregaExpres: false,
    subtitulos: false,
    packagingPremium: false,
    
    // Preferencias
    fechaEntregaDeseada: '',
    comentariosAdicionales: ''
  });

  const [errors, setErrors] = useState({});
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const paquetes = [
    {
      id: 'especial',
      nombre: 'Especial',
      precio: 50,
      descripcion: '3-5 min • 15-20 fotos • 1 revisión',
      icono: '📦'
    },
    {
      id: 'premium',
      nombre: 'Premium',
      precio: 90,
      descripcion: '5-8 min • 25-30 fotos • 2 revisiones • USB',
      icono: '⭐',
      popular: true
    },
    {
      id: 'deluxe',
      nombre: 'Deluxe',
      precio: 145,
      descripcion: '8-12 min • 40+ fotos • 3 revisiones • Packaging',
      icono: '💎'
    }
  ];

  const tiposEvento = [
    { id: 'bebe', label: 'Bebé / Bautizo', icon: '👶' },
    { id: 'boda', label: 'Boda / Aniversario', icon: '💑' },
    { id: 'cumpleanos', label: 'Cumpleaños', icon: '🎂' },
    { id: 'abuelos', label: 'Abuelos', icon: '👴' },
    { id: 'graduacion', label: 'Graduación', icon: '🎓' },
    { id: 'otro', label: 'Otro evento', icon: '🎁' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setUploadedFiles(prev => [...prev, ...files]);
    setFormData(prev => ({
      ...prev,
      fotos: [...prev.fotos, ...files]
    }));
  };

  const removeFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    setFormData(prev => ({
      ...prev,
      fotos: prev.fotos.filter((_, i) => i !== index)
    }));
  };

  const validateStep = (step) => {
    const newErrors = {};

    switch(step) {
      case 1:
        if (!formData.tipoEvento) newErrors.tipoEvento = 'Selecciona un tipo de evento';
        if (!formData.paquete) newErrors.paquete = 'Selecciona un paquete';
        break;
      case 2:
        if (!formData.nombre) newErrors.nombre = 'El nombre es obligatorio';
        if (!formData.email) newErrors.email = 'El email es obligatorio';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email inválido';
        if (!formData.telefono) newErrors.telefono = 'El teléfono es obligatorio';
        break;
      case 3:
        if (!formData.personaHomenaje) newErrors.personaHomenaje = 'Indica para quién es el videocuento';
        if (!formData.historia) newErrors.historia = 'Cuéntanos la historia';
        break;
      case 4:
        if (formData.fotos.length === 0) newErrors.fotos = 'Debes subir al menos una foto';
        break;
      default:
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 6));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const calculateTotal = () => {
    const paquete = paquetes.find(p => p.id === formData.paquete);
    let total = paquete ? paquete.precio : 0;
    
    if (formData.entregaExpres) total += 40;
    if (formData.subtitulos) total += 25;
    if (formData.packagingPremium) total += 20;
    
    return total;
  };

  const handleSubmit = async () => {
    if (!validateStep(5)) return;

    // Aquí se enviaría el formulario
    // Por ahora, guardaremos los datos y navegaremos a confirmación
    localStorage.setItem('pedidoData', JSON.stringify({
      ...formData,
      total: calculateTotal()
    }));
    
    navigate('/confirmacion');
  };

  const renderStep = () => {
    switch(currentStep) {
      case 1:
        return (
          <div className="form-step">
            <h2>Paso 1: Elige tu paquete</h2>
            
            <div className="form-group">
              <label>Tipo de evento *</label>
              <div className="event-types">
                {tiposEvento.map(tipo => (
                  <div
                    key={tipo.id}
                    className={`event-type-card ${formData.tipoEvento === tipo.id ? 'selected' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, tipoEvento: tipo.id }))}
                  >
                    <span className="event-icon">{tipo.icon}</span>
                    <span className="event-label">{tipo.label}</span>
                  </div>
                ))}
              </div>
              {errors.tipoEvento && <span className="error">{errors.tipoEvento}</span>}
            </div>

            <div className="form-group">
              <label>Selecciona tu paquete *</label>
              <div className="paquetes-grid">
                {paquetes.map(paquete => (
                  <div
                    key={paquete.id}
                    className={`paquete-card ${formData.paquete === paquete.id ? 'selected' : ''} ${paquete.popular ? 'popular' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, paquete: paquete.id }))}
                  >
                    {paquete.popular && <div className="popular-badge">MÁS POPULAR</div>}
                    <div className="paquete-icon">{paquete.icono}</div>
                    <h3>{paquete.nombre}</h3>
                    <div className="paquete-precio">{paquete.precio}€</div>
                    <p className="paquete-descripcion">{paquete.descripcion}</p>
                  </div>
                ))}
              </div>
              {errors.paquete && <span className="error">{errors.paquete}</span>}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="form-step">
            <h2>Paso 2: Tus datos</h2>
            
            <div className="form-group">
              <label htmlFor="nombre">Nombre completo *</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleInputChange}
                placeholder="Tu nombre y apellidos"
              />
              {errors.nombre && <span className="error">{errors.nombre}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="tu@email.com"
              />
              {errors.email && <span className="error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="telefono">Teléfono *</label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                value={formData.telefono}
                onChange={handleInputChange}
                placeholder="+34 600 000 000"
              />
              {errors.telefono && <span className="error">{errors.telefono}</span>}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="form-step">
            <h2>Paso 3: Cuéntanos tu historia</h2>
            
            <div className="form-group">
              <label htmlFor="personaHomenaje">¿Para quién es el videocuento? *</label>
              <input
                type="text"
                id="personaHomenaje"
                name="personaHomenaje"
                value={formData.personaHomenaje}
                onChange={handleInputChange}
                placeholder="Ej: Mi madre María, mi hijo Lucas, mi pareja..."
              />
              {errors.personaHomenaje && <span className="error">{errors.personaHomenaje}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="fechaEvento">Fecha del evento (si aplica)</label>
              <input
                type="date"
                id="fechaEvento"
                name="fechaEvento"
                value={formData.fechaEvento}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="historia">Cuéntanos la historia *</label>
              <textarea
                id="historia"
                name="historia"
                value={formData.historia}
                onChange={handleInputChange}
                rows="6"
                placeholder="Cuéntanos todo lo que quieres que aparezca en el videocuento. Anécdotas, momentos especiales, características de la persona, mensaje que quieres transmitir... No te cortes, cuanto más nos cuentes, mejor será el resultado."
              />
              {errors.historia && <span className="error">{errors.historia}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="momentosEspeciales">Momentos o frases que no pueden faltar</label>
              <textarea
                id="momentosEspeciales"
                name="momentosEspeciales"
                value={formData.momentosEspeciales}
                onChange={handleInputChange}
                rows="4"
                placeholder="Ej: Su frase favorita es..., No puede faltar la foto de..., Importante mencionar cuando..."
              />
            </div>

            <div className="form-group">
              <label htmlFor="musicaPreferencia">Preferencia de música</label>
              <select
                id="musicaPreferencia"
                name="musicaPreferencia"
                value={formData.musicaPreferencia}
                onChange={handleInputChange}
              >
                <option value="">Selecciona un estilo</option>
                <option value="emotiva">Emotiva/Instrumental</option>
                <option value="alegre">Alegre/Animada</option>
                <option value="romantica">Romántica</option>
                <option value="infantil">Infantil/Dulce</option>
                <option value="clasica">Clásica</option>
                <option value="moderna">Moderna/Pop</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="estiloNarracion">Estilo de narración</label>
              <select
                id="estiloNarracion"
                name="estiloNarracion"
                value={formData.estiloNarracion}
                onChange={handleInputChange}
              >
                <option value="">Selecciona un estilo</option>
                <option value="emotiva">Emotiva y cálida</option>
                <option value="infantil">Infantil y animada</option>
                <option value="romantica">Romántica y suave</option>
                <option value="natural">Natural y cercana</option>
              </select>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="form-step">
            <h2>Paso 4: Sube tus fotos</h2>
            
            <div className="form-group">
              <label>Fotos para el videocuento *</label>
              <div className="file-upload-area">
                <input
                  type="file"
                  id="fotos"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
                <label htmlFor="fotos" className="file-upload-button">
                  <span className="upload-icon">📸</span>
                  <span>Seleccionar fotos</span>
                  <span className="upload-hint">Puedes seleccionar múltiples fotos a la vez</span>
                </label>
              </div>
              {errors.fotos && <span className="error">{errors.fotos}</span>}
              
              {uploadedFiles.length > 0 && (
                <div className="uploaded-files">
                  <h4>Fotos seleccionadas ({uploadedFiles.length}):</h4>
                  <div className="files-grid">
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="file-item">
                        <img 
                          src={URL.createObjectURL(file)} 
                          alt={`Preview ${index + 1}`}
                        />
                        <button 
                          type="button"
                          className="remove-file"
                          onClick={() => removeFile(index)}
                        >
                          ✕
                        </button>
                        <span className="file-name">{file.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <p className="help-text">
                💡 Consejo: Sube fotos en buena calidad. Acepta JPG, PNG. 
                Cantidad recomendada: {formData.paquete === 'especial' ? '15-20' : formData.paquete === 'premium' ? '25-30' : '40+'} fotos.
              </p>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="form-step">
            <h2>Paso 5: Opciones adicionales</h2>
            
            <div className="extras-list">
              <div className="extra-item">
                <div className="extra-info">
                  <input
                    type="checkbox"
                    id="entregaExpres"
                    name="entregaExpres"
                    checked={formData.entregaExpres}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="entregaExpres">
                    <strong>Entrega Express (3-4 días)</strong>
                    <span>Prioridad máxima en tu pedido</span>
                  </label>
                </div>
                <span className="extra-precio">+40€</span>
              </div>

              <div className="extra-item">
                <div className="extra-info">
                  <input
                    type="checkbox"
                    id="subtitulos"
                    name="subtitulos"
                    checked={formData.subtitulos}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="subtitulos">
                    <strong>Subtítulos en segundo idioma</strong>
                    <span>Inglés, gallego, asturiano u otro</span>
                  </label>
                </div>
                <span className="extra-precio">+25€</span>
              </div>

              <div className="extra-item">
                <div className="extra-info">
                  <input
                    type="checkbox"
                    id="packagingPremium"
                    name="packagingPremium"
                    checked={formData.packagingPremium}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="packagingPremium">
                    <strong>Packaging Premium</strong>
                    <span>Caja personalizada para regalo</span>
                  </label>
                </div>
                <span className="extra-precio">+20€</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="fechaEntregaDeseada">Fecha de entrega deseada</label>
              <input
                type="date"
                id="fechaEntregaDeseada"
                name="fechaEntregaDeseada"
                value={formData.fechaEntregaDeseada}
                onChange={handleInputChange}
                min={new Date().toISOString().split('T')[0]}
              />
              <p className="help-text">
                Indica cuándo necesitas el videocuento. Te confirmaremos si es posible.
              </p>
            </div>

            <div className="form-group">
              <label htmlFor="comentariosAdicionales">Comentarios adicionales</label>
              <textarea
                id="comentariosAdicionales"
                name="comentariosAdicionales"
                value={formData.comentariosAdicionales}
                onChange={handleInputChange}
                rows="4"
                placeholder="Cualquier detalle adicional que quieras que sepamos..."
              />
            </div>
          </div>
        );

      case 6:
        return (
          <div className="form-step">
            <h2>Resumen de tu pedido</h2>
            
            <div className="pedido-resumen">
              <div className="resumen-section">
                <h3>📦 Paquete seleccionado</h3>
                <p><strong>{paquetes.find(p => p.id === formData.paquete)?.nombre}</strong></p>
                <p>{paquetes.find(p => p.id === formData.paquete)?.descripcion}</p>
              </div>

              <div className="resumen-section">
                <h3>👤 Datos de contacto</h3>
                <p><strong>{formData.nombre}</strong></p>
                <p>{formData.email}</p>
                <p>{formData.telefono}</p>
              </div>

              <div className="resumen-section">
                <h3>🎬 Detalles del videocuento</h3>
                <p><strong>Para:</strong> {formData.personaHomenaje}</p>
                <p><strong>Tipo:</strong> {tiposEvento.find(t => t.id === formData.tipoEvento)?.label}</p>
                <p><strong>Fotos subidas:</strong> {formData.fotos.length}</p>
              </div>

              {(formData.entregaExpres || formData.subtitulos || formData.packagingPremium) && (
                <div className="resumen-section">
                  <h3>✨ Extras</h3>
                  {formData.entregaExpres && <p>• Entrega Express (+40€)</p>}
                  {formData.subtitulos && <p>• Subtítulos (+25€)</p>}
                  {formData.packagingPremium && <p>• Packaging Premium (+20€)</p>}
                </div>
              )}

              <div className="resumen-total">
                <h3>Total a pagar</h3>
                <div className="total-amount">{calculateTotal()}€</div>
                <p className="total-note">Señal 50%: {(calculateTotal() / 2).toFixed(2)}€</p>
              </div>

              <div className="terminos">
                <label>
                  <input type="checkbox" required />
                  He leído y acepto los <a href="/terminos" target="_blank">términos y condiciones</a>
                </label>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="pedido">
      <div className="pedido-container">
        {/* Progress bar */}
        <div className="progress-bar">
          <div className="progress-steps">
            {[1, 2, 3, 4, 5, 6].map(step => (
              <div
                key={step}
                className={`progress-step ${currentStep >= step ? 'active' : ''} ${currentStep === step ? 'current' : ''}`}
              >
                <div className="step-circle">{step}</div>
                <div className="step-label">
                  {step === 1 && 'Paquete'}
                  {step === 2 && 'Datos'}
                  {step === 3 && 'Historia'}
                  {step === 4 && 'Fotos'}
                  {step === 5 && 'Extras'}
                  {step === 6 && 'Resumen'}
                </div>
              </div>
            ))}
          </div>
          <div className="progress-line">
            <div 
              className="progress-fill" 
              style={{ width: `${((currentStep - 1) / 5) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Form content */}
        <div className="form-content">
          {renderStep()}
        </div>

        {/* Navigation buttons */}
        <div className="form-navigation">
          {currentStep > 1 && (
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={prevStep}
            >
              ← Anterior
            </button>
          )}
          
          {currentStep < 6 ? (
            <button 
              type="button" 
              className="btn btn-primary"
              onClick={nextStep}
            >
              Siguiente →
            </button>
          ) : (
            <button 
              type="button" 
              className="btn btn-primary btn-large"
              onClick={handleSubmit}
            >
              Ir a pago →
            </button>
          )}
        </div>

        {/* Help section */}
        <div className="form-help">
          <p>¿Necesitas ayuda? <a href="https://wa.me/34XXXXXXXXX">Contáctanos por WhatsApp</a></p>
        </div>
      </div>
    </div>
  );
}

export default Pedido;
