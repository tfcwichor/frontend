import React, { useState, useEffect } from 'react';

export const Inventario = () => {
  const [equipos, setEquipos] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/inventario')
      .then(res => res.json())
      .then(json => { if (json.success) setEquipos(json.data); })
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ 
      position: 'fixed',
      top: '84px', left: 0, right: 0, bottom: 0,
      backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.85)), url("https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1920")', 
      backgroundSize: 'cover', 
      backgroundPosition: 'center',
      overflowY: 'auto',
      padding: '50px 40px',
      boxSizing: 'border-box'
    }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        
        {/* Encabezado Principal de la Página */}
        <div style={{ borderLeft: '4px solid #ff6b00', paddingLeft: '20px', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#ffffff', margin: 0, letterSpacing: '1px', textTransform: 'uppercase', fontFamily: '"Arial Black", Gadget, sans-serif' }}>
            INVENTARIO TÉCNICO
          </h2>
          <p style={{ color: '#a0a0ab', margin: '5px 0 0 0', fontSize: '16px', fontFamily: 'sans-serif', fontWeight: '300' }}>
            Equipamiento audiovisual e infraestructura logística de alta gama homologada.
          </p>
        </div>
        
        {/* Cuadrícula de Tarjetas Profesionales (Grid) */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: '25px' 
        }}>
          {equipos.map(item => {
            const tieneStock = item.stock > 0;
            
            return (
              <div key={item.id} style={{ 
                backgroundColor: 'rgba(20, 20, 24, 0.75)', 
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderRadius: '12px', 
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '25px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'between',
                transition: 'all 0.3s ease',
                boxShadow: '0 15px 35px rgba(0,0,0,0.4)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                {/* Línea sutil decorativa superior para denotar calidad */}
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '3px', backgroundColor: 'rgba(255, 107, 0, 0.4)' }}></div>

                {/* Header de la tarjeta (Categoría y Referencia) */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <span style={{ 
                    backgroundColor: 'rgba(255, 107, 0, 0.12)', 
                    color: '#ff6b00', 
                    padding: '4px 10px', 
                    borderRadius: '4px', 
                    fontSize: '11px', 
                    fontWeight: '700',
                    letterSpacing: '0.5px',
                    textTransform: 'uppercase',
                    fontFamily: 'sans-serif'
                  }}>
                    {item.categoria}
                  </span>
                  <span style={{ color: '#52525b', fontSize: '12px', fontFamily: 'monospace', fontWeight: 'bold' }}>
                    REF-#{item.id}
                  </span>
                </div>

                {/* Nombre del Equipo */}
                <h3 style={{ 
                  margin: '0 0 20px 0', 
                  fontSize: '20px', 
                  color: '#ffffff', 
                  fontWeight: '700', 
                  fontFamily: 'sans-serif',
                  lineHeight: '1.3',
                  minHeight: '52px' // Mantiene alineadas las tarjetas aunque el nombre sea largo
                }}>
                  {item.nombre}
                </h3>

                {/* Divisor interno */}
                <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.06)', marginBottom: '20px' }}></div>

                {/* Información de Cierre (Precio y Disponibilidad) */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                  <div>
                    <span style={{ display: 'block', color: '#71717a', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px', fontFamily: 'sans-serif' }}>
                      Tarifa Base / Día
                    </span>
                    <span style={{ color: '#ffffff', fontSize: '18px', fontWeight: '800', fontFamily: 'sans-serif' }}>
                      ${item.precioBase.toLocaleString('es-CO')}{' '}
                      <span style={{ fontSize: '12px', color: '#ff6b00', fontWeight: '600' }}>COP</span>
                    </span>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <span style={{ display: 'block', color: '#71717a', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px', fontFamily: 'sans-serif' }}>
                      Estado
                    </span>
                    <span style={{ 
                      color: tieneStock ? '#10b981' : '#ef4444', 
                      fontSize: '13px', 
                      fontWeight: '700',
                      fontFamily: 'sans-serif',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}>
                      <span style={{ 
                        width: '7px', 
                        height: '7px', 
                        borderRadius: '50%', 
                        backgroundColor: tieneStock ? '#10b981' : '#ef4444',
                        display: 'inline-block'
                      }}></span>
                      {tieneStock ? `${item.stock} Disp.` : 'Agotado'}
                    </span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};