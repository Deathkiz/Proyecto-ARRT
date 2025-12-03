import React from 'react';

export default function Features() {
  return (
    <section id="features" className="features container">
      <h2>Características</h2>
      <div className="cards">
        <div className="card">
          <h3>Foros activos</h3>
          <p>Discute partidos en tiempo real con la comunidad.</p>
        </div>
        <div className="card">
          <h3>Estadísticas</h3>
          <p>Sigue resultados y clasificaciones actualizadas.</p>
        </div>
        <div className="card">
          <h3>Eventos</h3>
          <p>Organiza quedadas y eventos deportivos locales.</p>
        </div>
      </div>
    </section>
  );
}
