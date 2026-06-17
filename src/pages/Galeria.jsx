import React, { useState, useEffect } from 'react';

export const Galeria = () => {
  const [eventos, setEventos] = useState([]);
  const [categoriaActiva, setCategoriaActiva] = useState('TODOS');

  useEffect(() => {
    fetch('http://localhost:5000/api/galeria')
      .then(res => res.json())
      .then(json => { 
        if (json.success) {
          const datosEnriquecidos = json.data.map(ev => ({
            ...ev,
            asistentes: ev.asistentes || '1,200+',
            infraestructura: ev.infraestructura || 'Sonido Line Array & Iluminación Beam',
            categoria_filtro: ev.titulo.toLowerCase().includes('boda') || ev.titulo.toLowerCase().includes('matrimonio') ? 'SOCIAL' : 
                              ev.titulo.toLowerCase().includes('corporativo') || ev.titulo.toLowerCase().includes('congreso') ? 'CORPORATIVO' : 'CONCIERTO'
          }));
          setEventos(datosEnriquecidos);
        } 
      })
      .catch(err => console.error("Error cargando galería:", err));
  }, []);

  const eventosFiltrados = categoriaActiva === 'TODOS' 
    ? eventos 
    : eventos.filter(ev => ev.categoria_filtro === categoriaActiva);

  const categorias = ['TODOS', 'CONCIERTO', 'CORPORATIVO', 'SOCIAL'];

  return (
    <div style={{ 
      position: 'fixed',
      top: '84px', left: 0, right: 0, bottom: 0,
      backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.82), rgba(0, 0, 0, 0.88)), url("https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1920")', 
      backgroundSize: 'cover', 
      backgroundPosition: 'center',
      overflowY: 'auto',
      padding: '50px 40px',
      boxSizing: 'border-box'
    }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        
        <div style={{ borderLeft: '4px solid #ff6b00', paddingLeft: '20px', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#ffffff', margin: 0, letterSpacing: '1px', textTransform: 'uppercase', fontFamily: '"Arial Black", Gadget, sans-serif' }}>
            PORTAFOLIO DE MONTAJES
          </h2>
          <p style={{ color: '#a0a0ab', margin: '5px 0 0 0', fontSize: '16px', fontFamily: 'sans-serif', fontWeight: '300' }}>
            Evidencia fotográfica e ingeniería logística desplegada en los escenarios más exigentes de la región.
          </p>
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '15px', 
          marginBottom: '40px', 
          borderBottom: '1px solid rgba(255,255,255,0.08)', 
          paddingBottom: '15px' 
        }}>
          {categorias.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoriaActiva(cat)}
              style={{
                backgroundColor: categoriaActiva === cat ? '#ff6b00' : 'rgba(255, 255, 255, 0.04)',
                color: '#ffffff',
                border: 'none',
                padding: '10px 24px',
                borderRadius: '6px',
                fontSize: '13px',
                fontWeight: '700',
                cursor: 'pointer',
                letterSpacing: '1px',
                fontFamily: 'sans-serif',
                transition: 'all 0.3s ease',
                boxShadow: categoriaActiva === cat ? '0 4px 15px rgba(255, 107, 0, 0.3)' : 'none'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', 
          gap: '30px' 
        }}>
          {eventosFiltrados.map(ev => (
            <div key={ev.id} style={{ 
              backgroundColor: 'rgba(20, 20, 24, 0.75)', 
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              borderRadius: '16px', 
              overflow: 'hidden', 
              border: '1px solid rgba(255, 255, 255, 0.08)', 
              boxShadow: '0 20px 45px rgba(0,0,0,0.6)',
              display: 'flex',
              flexDirection: 'column'
            }}>
              
              <div style={{ position: 'relative', width: '100%', height: '260px', overflow: 'hidden' }}>
                <img 
                  src={ev.imagen} 
                  alt={ev.titulo} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
                <span style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  backgroundColor: 'rgba(0, 0, 0, 0.75)',
                  color: '#ff6b00',
                  border: '1px solid #ff6b00',
                  padding: '4px 12px',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontWeight: '700',
                  letterSpacing: '0.5px'
                }}>
                  {ev.categoria_filtro}
                </span>
              </div>

              <div style={{ padding: '30px', fontFamily: 'sans-serif', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ margin: '0 0 10px 0', fontSize: '22px', fontWeight: '700', color: '#ffffff', lineHeight: '1.3' }}>
                  {ev.titulo}
                </h3>
                
                <p style={{ margin: '0 0 20px 0', color: '#ff6b00', fontSize: '15px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  📍 {ev.ubicacion}
                </p>

                <div style={{ 
                  backgroundColor: 'rgba(10, 10, 12, 0.6)', 
                  borderRadius: '8px', 
                  padding: '15px', 
                  marginBottom: '20px',
                  border: '1px solid rgba(255,255,255,0.04)' 
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px' }}>
                    <span style={{ color: '#71717a' }}>Infraestructura:</span>
                    <span style={{ color: '#ffffff', fontWeight: '500', textAlign: 'right', maxWidth: '200px' }}>{ev.infraestructura}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px' }}>
                    <span style={{ color: '#71717a' }}>Aforo Controlado:</span>
                    <span style={{ color: '#ffffff', fontWeight: '500' }}>{ev.asistentes} PAX</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                    <span style={{ color: '#71717a' }}>Fecha Operativa:</span>
                    <span style={{ color: '#a0a0ab' }}>{ev.fecha}</span>
                  </div>
                </div>

                <div style={{ marginTop: 'auto', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '12px', color: '#71717a', fontWeight: '500' }}>Sistemas de Control:</span>
                  <span style={{ fontSize: '11px', color: '#10b981', fontWeight: '700', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }}></span>
                    Montaje Exitoso
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};