import React, { useState } from 'react';

export const SolicitarEvento = () => {
  const [formData, setFormData] = useState({ nombreCliente: '', email: '', telefono: '', tipoEvento: 'Concierto', fecha: '', detalles: '' });
  const [respuesta, setRespuesta] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/solicitar-evento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      setRespuesta(data);
      if (data.success) setFormData({ nombreCliente: '', email: '', telefono: '', tipoEvento: 'Concierto', fecha: '', detalles: '' });
    } catch {
      setRespuesta({ success: false, message: "Error al registrar en el servidor central." });
    }
  };

  return (
    <div style={{ 
      position: 'fixed',
      top: '84px', left: 0, right: 0, bottom: 0,
      backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.85)), url("https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1920")', 
      backgroundSize: 'cover', 
      backgroundPosition: 'center',
      overflowY: 'auto',
      padding: '50px 20px',
      boxSizing: 'border-box'
    }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        
        {/* Encabezado */}
        <div style={{ borderLeft: '4px solid #ff6b00', paddingLeft: '20px', marginBottom: '35px', textAlign: 'left' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#ffffff', margin: 0, letterSpacing: '1px', textTransform: 'uppercase', fontFamily: '"Arial Black", Gadget, sans-serif' }}>
            COTIZACIÓN DE EVENTOS
          </h2>
          <p style={{ color: '#a0a0ab', margin: '5px 0 0 0', fontSize: '16px', fontFamily: 'sans-serif', fontWeight: '300' }}>
            Reserva infraestructura técnica y logística especializada para tu proyecto.
          </p>
        </div>
        
        {/* Alertas */}
        {respuesta && (
          <div style={{ 
            padding: '16px', 
            marginBottom: '25px', 
            borderRadius: '8px', 
            textAlign: 'center', 
            fontSize: '15px', 
            fontFamily: 'sans-serif',
            fontWeight: '600',
            backgroundColor: respuesta.success ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)', 
            color: respuesta.success ? '#10b981' : '#ef4444', 
            border: respuesta.success ? '1px solid #10b981' : '1px solid #ef4444',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
          }}>
            {respuesta.message}
          </div>
        )}

        {/* Formulario Glassmorphism */}
        <form onSubmit={handleSubmit} style={{ 
          backgroundColor: 'rgba(20, 20, 24, 0.75)', 
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          padding: '45px', 
          borderRadius: '16px', 
          border: '1px solid rgba(255, 255, 255, 0.08)', 
          boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '3px', backgroundColor: 'rgba(255, 107, 0, 0.4)' }}></div>

          <div style={{ marginBottom: '25px' }}>
            <label style={labelEstilo}>Nombre Completo o Razón Social</label>
            <input type="text" name="nombreCliente" value={formData.nombreCliente} onChange={handleChange} required placeholder="Ej. Juan Pérez / Empresa X" style={inputEstilo} />
          </div>
          
          <div style={{ display: 'flex', gap: '20px', marginBottom: '25px' }}>
            <div style={{ flex: 1 }}>
              <label style={labelEstilo}>Correo Electrónico</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="ejemplo@correo.com" style={inputEstilo} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={labelEstilo}>Teléfono Celular</label>
              <input type="tel" name="telefono" value={formData.telefono} onChange={handleChange} placeholder="+57 300 000 0000" style={inputEstilo} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '20px', marginBottom: '25px' }}>
            <div style={{ flex: 1 }}>
              <label style={labelEstilo}>Línea o Tipo de Evento</label>
              <select name="tipoEvento" value={formData.tipoEvento} onChange={handleChange} style={inputEstilo}>
                <option value="Concierto">Concierto / Festival</option>
                <option value="Matrimonio">Matrimonio / Social de Gala</option>
                <option value="Corporativo">Corporativo / Congreso</option>
                <option value="Fiesta de Quince">Gala Temática</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={labelEstilo}>Fecha Planificada</label>
              <input type="date" name="fecha" value={formData.fecha} onChange={handleChange} required style={inputEstilo} />
            </div>
          </div>

          <div style={{ marginBottom: '35px' }}>
            <label style={labelEstilo}>Especificaciones Técnicas Solicitadas</label>
            <textarea name="detalles" rows="4" value={formData.detalles} onChange={handleChange} placeholder="Describa aquí requerimientos clave de sonido (PA), sistemas de iluminación, pantallas LED o estructuras..." style={{ ...inputEstilo, resize: 'none' }}></textarea>
          </div>

          <button type="submit" style={{ 
            width: '100%', 
            backgroundColor: '#ff6b00', 
            color: '#ffffff', 
            border: 'none', 
            padding: '16px', 
            fontSize: '16px', 
            fontWeight: '700', 
            borderRadius: '6px', 
            cursor: 'pointer', 
            fontFamily: 'sans-serif',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            boxShadow: '0 4px 15px rgba(255, 107, 0, 0.3)'
          }}>
            Enviar Solicitud de Ingeniería Técnica
          </button>
        </form>
      </div>
    </div>
  );
};

const labelEstilo = {
  display: 'block', 
  marginBottom: '8px', 
  color: '#a0a0ab', 
  fontSize: '13px', 
  fontWeight: '600', 
  fontFamily: 'sans-serif',
  textTransform: 'uppercase',
  letterSpacing: '0.5px'
};

const inputEstilo = {
  width: '100%',
  padding: '14px 16px',
  boxSizing: 'border-box',
  borderRadius: '6px',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  backgroundColor: 'rgba(10, 10, 12, 0.8)',
  color: '#ffffff',
  fontSize: '15px',
  outline: 'none',
  fontFamily: 'sans-serif'
};