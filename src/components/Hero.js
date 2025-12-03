import React from 'react';

export default function Hero({ imageUrl }) {
  return (
    <section className="hero" style={{ backgroundImage: `url(${imageUrl})` }}>
      <div className="hero-overlay" />
      <div className="container hero-content">
        <h1>Bienvenido a SportsForum</h1>
        <p>Conecta con aficionados, comparte resultados y discute tus deportes favoritos.</p>
        <div className="hero-ctas">
          <button className="btn btn-primary">Empezar</button>
          <button className="btn btn-secondary">Ver más</button>
        </div>
      </div>
    </section>
  );
}
