import React, { useState, useMemo } from 'react';
import '../App.css';

export default function Landing1() {
  // Background image removed per request; page will use palette colors instead
  const [showAbout, setShowAbout] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('recent');

  const popular = useMemo(() => [
    'Fútbol - Liga local',
    'Baloncesto - Resultados',
    'Tenis - Torneos',
    'Running - Entrenamientos',
    'Natación - Técnicas'
  ], []);

  const categories = useMemo(() => [
    'Fútbol', 'Baloncesto', 'Tenis', 'Running', 'Natación', 'Otros'
  ], []);

  const topics = useMemo(() => [
    { id: 1, title: 'Resumen: partido de ayer', forum: 'Fútbol', activity: 12 },
    { id: 2, title: 'Mejores ejercicios de entrenamiento', forum: 'Running', activity: 8 },
    { id: 3, title: 'Análisis táctico del equipo', forum: 'Fútbol', activity: 20 },
    { id: 4, title: 'Equipamiento recomendado 2025', forum: 'Tenis', activity: 5 }
  ], []);

  const filteredTopics = topics
    .filter(t => t.title.toLowerCase().includes(query.toLowerCase()) || t.forum.toLowerCase().includes(query.toLowerCase()))
    .sort((a,b) => filter === 'recent' ? b.id - a.id : b.activity - a.activity);

  return (
    <div className="landing1">
      <div className="landing-overlay">
        <header className="landing-header container">
          <div className="left">
            <div className="logo" onClick={() => setShowAbout(true)}>SportsForum</div>
          </div>
          <div className="center">
            <input className="search" placeholder="Buscar temas, foros o usuarios" value={query} onChange={e => setQuery(e.target.value)} />
          </div>
          <div className="right">
            <button className="btn btn-outline">Iniciar sesión</button>
            <button className="btn btn-primary">Registrarse</button>
          </div>
        </header>

        <main className="landing-main container">
          <aside className="left-sidebar">
            <h4>Categorías</h4>
            <ul>
              {categories.map(c => <li key={c}><a href={`#cat-${c}`}>{c}</a></li>)}
            </ul>
            <div className="quick-access">
              <strong>Accesos rápidos</strong>
              <ul>
                <li><a href="#new">Crear tema</a></li>
                <li><a href="#top">Top usuarios</a></li>
              </ul>
            </div>
          </aside>

          <section className="center-content">
            <div className="topics-controls">
              <div className="tabs">
                <button className={`tab ${filter==='recent'?'active':''}`} onClick={() => setFilter('recent')}>Más recientes</button>
                <button className={`tab ${filter==='active'?'active':''}`} onClick={() => setFilter('active')}>Más activos</button>
              </div>
              <div className="register-cta">
                <button className="btn btn-primary" onClick={() => alert('Redirigir a registro')}>Regístrate ahora</button>
              </div>
            </div>

            <div className="topics-list">
              {filteredTopics.map(t => (
                <article key={t.id} className="topic-card">
                  <h3>
                    <a href={`#topic-${t.id}`} onClick={(e) => { e.preventDefault(); alert('Ir al foro ' + t.forum); }}>
                      {t.title}
                    </a>
                  </h3>
                  <div className="meta">Foro: {t.forum} · Actividad: {t.activity}</div>
                </article>
              ))}
            </div>
          </section>

          <aside className="right-panel">
            <h4>Temas populares</h4>
            <ul className="popular-list">
              {popular.map(p => <li key={p}><a href={`#p-${p}`} onClick={() => alert('Abrir tema: '+p)}>{p}</a></li>)}
            </ul>
            <div className="create-account-cta">
              <p>Crear una cuenta para comentar</p>
              <button className="btn btn-primary" onClick={() => alert('Ir a registro')}>Crear cuenta</button>
            </div>
          </aside>
        </main>

        {showAbout && (
          <div className="modal" role="dialog" aria-modal="true">
            <div className="modal-inner">
              <h3>Sobre SportsForum</h3>
              <p>SportsForum es una comunidad para aficionados al deporte. Aquí puedes crear temas, participar en foros y compartir eventos.</p>
              <div className="modal-actions"><button className="btn" onClick={() => setShowAbout(false)}>Cerrar</button></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
