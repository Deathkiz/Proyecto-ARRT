import React from 'react';
import '../App.css';

export default function Rules() {
  return (
    <div className="register-page container">
      <div className="register-card">
        <h2>Normas del foro</h2>
        <p className="register-sub">Lee las normas antes de participar. Mantén el respeto y evita contenido inapropiado.</p>
        <ol>
          <li>Respeta a los demás miembros.</li>
          <li>No publiques contenido ofensivo.</li>
          <li>Usa tu correo institucional para registrarte.</li>
        </ol>
        <div style={{marginTop:12}}>
          <button className="btn btn-outline" onClick={() => { window.location.hash = '#/'; }}>Volver</button>
        </div>
      </div>
    </div>
  );
}
