import React, { useState } from 'react';
import { Inventario } from './pages/Inventario';
import { SolicitarEvento } from './pages/SolicitarEvento';
import { Galeria } from './pages/Galeria';

export default function App() {
  const [paginaActual, setPaginaActual] = useState('inicio');

  return (
    <div style={{ backgroundColor: '#000000', color: '#ffffff', minHeight: '100vh', fontFamily: '"Arial Black", Gadget, sans-serif', margin: 0, padding: 0 }}>
      <nav style={{ backgroundColor: '#000000', borderBottom: '2px solid #ff6b00', padding: '15px 0', position: 'sticky', top: 0, zIndex: 1000 }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div onClick={() => setPaginaActual('inicio')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ backgroundColor: '#141418', border: '1px solid #ff6b00', padding: '5px 15px', borderRadius: '4px', textAlign: 'center' }}>
              <span style={{ color: '#ffffff', fontSize: '12px', display: 'block', fontWeight: 'bold' }}>BAHÍA</span>
              <span style={{ color: '#ff6b00', fontSize: '10px', display: 'block' }}>PRODUCCIONES</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '30px' }}>
            <button onClick={() => setPaginaActual('inicio')} style={btnEstilo(paginaActual === 'inicio')}>INICIO</button>
            <button onClick={() => setPaginaActual('inventario')} style={btnEstilo(paginaActual === 'inventario')}>INVENTARIO</button>
            <button onClick={() => setPaginaActual('solicitar')} style={btnEstilo(paginaActual === 'solicitar')}>SOLICITAR EVENTO</button>
            <button onClick={() => setPaginaActual('galeria')} style={btnEstilo(paginaActual === 'galeria')}>GALERÍA</button>
          </div>
        </div>
      </nav>


<main>
  {paginaActual === 'inicio' && <VistaInicio setPaginaActual={setPaginaActual} />}
  {paginaActual === 'inventario' && <Inventario />}
  {paginaActual === 'solicitar' && <SolicitarEvento />}
  {paginaActual === 'galeria' && <Galeria />}
</main>
    </div>
  );
}

const btnEstilo = (activo) => ({
  backgroundColor: 'transparent',
  border: 'none',
  color: activo ? '#ff6b00' : '#ffffff',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold',
  letterSpacing: '1px',
  transition: 'color 0.2s ease',
  fontFamily: 'sans-serif'
});

const VistaInicio = ({ setPaginaActual }) => (
  <div style={{ 
    position: 'relative',
    height: 'calc(100vh - 84px)', 
    width: '100%', // <-- Esto obliga a la imagen a ir de borde a borde
    backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.65), rgba(40, 10, 60, 0.4)), url("https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1920")', 
    backgroundSize: 'cover', 
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    boxSizing: 'border-box'
  }}>
    <h1 style={{ fontSize: '72px', color: '#ffffff', margin: '0 0 10px 0', letterSpacing: '2px', textTransform: 'uppercase', lineHeight: '1.1' }}>
      BIENVENIDOS A
    </h1>
    <h1 style={{ fontSize: '72px', color: '#ff6b00', margin: '0 0 30px 0', letterSpacing: '2px', textTransform: 'uppercase', lineHeight: '1.1' }}>
      BAHÍA PRODUCCIONES
    </h1>
    
    <p style={{ fontFamily: 'sans-serif', fontSize: '22px', color: '#ffffff', maxWidth: '800px', margin: '0 0 40px 0', fontWeight: '300', letterSpacing: '0.5px' }}>
      Donde la elegancia se encuentra con la celebración.
    </p>
    
    <button onClick={() => setPaginaActual('solicitar')} style={{ 
      backgroundColor: 'transparent', 
      color: '#ff6b00', 
      border: 'none',
      textDecoration: 'underline',
      fontSize: '18px', 
      cursor: 'pointer',
      fontFamily: 'sans-serif',
      fontWeight: '500'
    }}>
      Cotizar mi Evento
    </button>
  </div>
);