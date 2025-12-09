import React, { useState, useMemo, useEffect } from 'react';
import '../App.css';

export default function Landing1() {
  // Background image removed per request; page will use palette colors instead
  const [showAbout, setShowAbout] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('recent');
  const [selectedCategory, setSelectedCategory] = useState('Deportes en la universidad');
  const [selectedSport, setSelectedSport] = useState(null);
  const [loggedIn, setLoggedIn] = useState(Boolean(localStorage.getItem('sf_logged')));
  const [userName, setUserName] = useState(localStorage.getItem('sf_user') || '');

  useEffect(() => {
    const onLogin = () => {
      setLoggedIn(true);
      setUserName(localStorage.getItem('sf_user') || '');
    };
    const onLogout = () => {
      setLoggedIn(false);
      setUserName('');
    };
    window.addEventListener('sf-login', onLogin);
    window.addEventListener('sf-logout', onLogout);
    const handler = (e) => {
      // storage event (other windows)
      if (e.key === 'sf_logged') {
        if (e.newValue === '1') onLogin(); else onLogout();
      }
      if (e.key === 'sf_topics') {
        try {
          const newTopics = e.newValue ? JSON.parse(e.newValue) : [];
          setTopics(newTopics);
        } catch (err) {
          // ignore
        }
      }
    };
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener('sf-login', onLogin);
      window.removeEventListener('sf-logout', onLogout);
      window.removeEventListener('storage', handler);
    };
  }, []);

  const popular = useMemo(() => ([
    { title: 'Clásico de fútbol: Ingenieria de Sistemas vs. Ingenieria Mecanica', responses: 42, views: 1340 },
    { title: 'Consejos para primer maratón universitario', responses: 18, views: 820 },
    
  ]), []);

  const categories = useMemo(() => [
    'Deportes en la universidad', 'Deportes personales', 'Noticias', 'Debates'
  ], []);

  const sports = useMemo(() => [
    'Fútbol', 'Baloncesto', 'Atletismo', 'Voleibol', 'Ping pong'
  ], []);

  const initialTopics = [
    { id: 1, title: 'Resumen: partido de ayer', forum: 'Fútbol', activity: 12, author: 'María López', date: '2025-11-30', responses: 14, views: 320 },
    { id: 2, title: 'Mejores ejercicios de entrenamiento', forum: 'Running', activity: 8, author: 'Carlos Pérez', date: '2025-11-27', responses: 8, views: 150 },
    { id: 3, title: 'Análisis táctico del equipo', forum: 'Fútbol', activity: 20, author: 'Ana Gómez', date: '2025-12-01', responses: 22, views: 420 },
    { id: 4, title: 'Equipamiento recomendado 2025', forum: 'Tenis', activity: 5, author: 'Luis Martínez', date: '2025-10-12', responses: 3, views: 88 }
  ];
  const [topics, setTopics] = useState(() => {
    try {
      const raw = localStorage.getItem('sf_topics');
      return raw ? JSON.parse(raw) : initialTopics;
    } catch (err) {
      return initialTopics;
    }
  });
  const [showCreate, setShowCreate] = useState(false);
  const [newTopic, setNewTopic] = useState({ title: '', forum: '', content: '' });

  // Personal forum state for 'Deportes personales'
  const [personalForum, setPersonalForum] = useState(() => {
    try {
      const raw = localStorage.getItem('sf_personal_forum');
      if (raw) return JSON.parse(raw);
    } catch (e) {
      // ignore
    }
    return {
      id: 'personal-1',
      title: 'Rutida de gimnasio para mejorar la resistencia en futbol',
      author: 'Entrenador Usuario',
      publishedAt: Date.now() - (1000 * 60 * 60 * 6), // 6 hours ago by default
      likes: 12,
      followed: false,
      reported: false,
      highlightedCount: 2,
      content: 'Comparto aquí una rutina enfocada en mejorar la resistencia específica para fútbol. Incluye series de intervalos, ejercicios de fuerza y trabajo de campo. Sugerencias y experiencias bienvenidas.',
      comments: [
        { id: 1, author: 'María López', time: Date.now() - (1000 * 60 * 60 * 3), text: 'Excelente rutina, la practiqué 2 semanas.' },
        { id: 2, author: 'Carlos Pérez', time: Date.now() - (1000 * 60 * 30), text: '¿Con qué frecuencia recomiendas realizar los intervalos?' }
      ]
    };
  });
  const [commentText, setCommentText] = useState('');

  // persist topics to localStorage so other routes/components can read them
  useEffect(() => {
    try {
      localStorage.setItem('sf_topics', JSON.stringify(topics));
    } catch (e) {
      // ignore
    }
  }, [topics]);

  // persist personal forum
  useEffect(() => {
    try {
      localStorage.setItem('sf_personal_forum', JSON.stringify(personalForum));
    } catch (e) {
      // ignore
    }
  }, [personalForum]);

  function timeAgo(ts) {
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / (1000 * 60));
    if (mins < 60) return `hace ${mins}m`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `hace ${hours}h`;
    const days = Math.floor(hours / 24);
    return `hace ${days}d`;
  }

  const filteredTopics = topics
    .filter(t => (t.title.toLowerCase().includes(query.toLowerCase()) || t.forum.toLowerCase().includes(query.toLowerCase())))
    .filter(t => !selectedSport || t.forum.toLowerCase() === selectedSport.toLowerCase())
    .sort((a,b) => filter === 'recent' ? b.id - a.id : b.activity - a.activity);

  const latestComments = useMemo(() => ([
    { user: 'María López', location: 'Cancha de fútbol', excerpt: 'Gran partido ayer, la defensa mejoró mucho.' },
    { user: 'Carlos Pérez', location: 'Coliseo el Otoño', excerpt: '¿Alguien tiene la formación del equipo?' },
  ]), []);

  return (
    <div className="landing1">
      <div className="landing-overlay">
        <header className="landing-header container">
          <div className="left">
            <div
              className="title-block"
              role="button"
              tabIndex={0}
              onClick={() => setShowAbout(true)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { setShowAbout(true); } }}
              aria-label="Abrir información de SportsForum"
            >
              <img className="title-logo" src={process.env.PUBLIC_URL + '/images/logo-placeholder.svg'} alt="logo placeholder" />
              <div className="title-texts">
                <h1 className="site-title">SportsForum</h1>
                <p className="site-subtitle">Comparte, debate y vive el deporte universitario</p>
              </div>
            </div>
          </div>

          <div className="right">
            <input className="search" placeholder="Buscar temas, deportes o estudiantes" value={query} onChange={e => setQuery(e.target.value)} />
            <div className="header-actions">
              {!loggedIn ? (
                <>
                  <button className="btn btn-outline" onClick={() => { window.location.hash = '#/login'; }}>Iniciar sesión</button>
                  <button className="btn btn-primary" onClick={() => { window.location.hash = '#/register'; }}>Registrarse</button>
                </>
              ) : (
                <div className="header-user">
                  <button className="user-profile-btn" onClick={() => { window.location.hash = '#/profile'; }} aria-label={`Abrir perfil de ${userName}`}>
                    <div className="user-avatar-initials">{(userName || 'U').split(' ').map(s=>s[0]).slice(0,2).join('').toUpperCase()}</div>
                    <span className="user-name">Hola, {userName}</span>
                  </button>
                  <button className="btn btn-outline" onClick={() => {
                    localStorage.removeItem('sf_logged');
                    localStorage.removeItem('sf_user');
                    localStorage.removeItem('sf_user_email');
                    window.dispatchEvent(new Event('sf-logout'));
                    window.location.hash = '#/';
                  }}>Cerrar sesión</button>
                </div>
                )}
              </div>
            </div>
        </header>

        <main className="landing-main container">
          <aside className="left-sidebar">
            <h4>Categorías principales</h4>
            <ul>
              {categories.map(c => (
                <li key={c}>
                  <a
                    href={`#cat-${c}`}
                    className={c === selectedCategory ? 'selected' : ''}
                    onClick={(e) => { e.preventDefault(); setSelectedCategory(c); setSelectedSport(null); }}
                  >{c}</a>
                </li>
              ))}
            </ul>

            <div className="filter-section">
              <h5>Filtrar por deporte</h5>
              <ul className="filter-list">
                {sports.map(s => (
                  <li key={s}>
                    <button
                      type="button"
                      className={`filter-btn ${selectedSport === s ? 'selected' : ''}`}
                      onClick={() => setSelectedSport(selectedSport === s ? null : s)}
                    >{s}</button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="quick-access">
              <h5>Acceso rápido</h5>
              <ul>
                <li><a href={`#/rules`} className="link-accent">Normas del foro</a></li>
                <li><a href={`#/help`}>Ayuda</a></li>
              </ul>
            </div>
          </aside>

          <section className="center-content">
            <div className="center-header">
              <h2>Últimos temas</h2>
              <p className="center-subtitle">Crear una cuenta para participar en el debate</p>
            </div>

            {/* If the selected category is 'Deportes personales', show the personal sports panel */}
            {selectedCategory === 'Deportes personales' ? (
              loggedIn ? (
                <div className="personal-forum" style={{backgroundImage: `url(${process.env.PUBLIC_URL + '/mockup/3.jpg'})`}}>
                  <div className="personal-forum-inner">
                    <div className="personal-forum-bar">Deportes personales</div>
                    <div className="personal-forum-body">
                      <div className="forum-left">
                        <h3 className="forum-title">{personalForum.title}</h3>
                        <div className="forum-meta">
                          <small className="meta-item">por <strong>{personalForum.author}</strong></small>
                          <small className="meta-item">· {timeAgo(personalForum.publishedAt)}</small>
                          <small className="meta-item">· {personalForum.comments.length} respuestas</small>
                        </div>
                        <div className="forum-content">{personalForum.content}</div>
                      </div>

                      <div className="forum-right">
                        <div className="forum-actions">
                          <div className="forum-action">
                            <button className="btn btn-green" onClick={() => setPersonalForum(p => ({...p, likes: p.likes + 1}))}>Me gusta</button>
                            <div className="forum-like-count">{personalForum.likes}</div>
                          </div>
                          <div className="forum-action">
                            <button className="btn btn-green" onClick={() => setPersonalForum(p => ({...p, followed: !p.followed}))}>{personalForum.followed ? 'Siguiendo' : 'Seguir tema'}</button>
                          </div>
                          <div className="forum-action">
                            <button className="btn btn-green" onClick={() => setPersonalForum(p => ({...p, reported: true}))}>Reportar</button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="responses-divider">
                      <div className="responses-title">Respuestas</div>
                      <div className="responses-count">{personalForum.highlightedCount} destacadas</div>
                    </div>

                    <div className="comments-section">
                      {personalForum.comments.map(c => (
                        <div key={c.id} className="comment-box">
                          <div className="comment-header">
                            <div className="comment-author">{c.author}</div>
                            <div className="comment-time">{timeAgo(c.time)}</div>
                          </div>
                          <div className="comment-body">{c.text}</div>
                        </div>
                      ))}
                    </div>

                    <div className="comment-form">
                      <textarea
                        className="comment-input"
                        placeholder="Escribe tu respuesta y comparte tu experiencia..."
                        value={commentText}
                        onChange={e => setCommentText(e.target.value)}
                      />
                      <div className="comment-controls">
                        <div className="comment-note">Consejo: sé respetuoso y evita contenido fuera de tema.</div>
                        <div className="comment-publish">
                          <button className="btn btn-primary" onClick={() => {
                            if (!commentText.trim()) return;
                            const next = { id: Date.now(), author: userName || 'Usuario', time: Date.now(), text: commentText.trim() };
                            setPersonalForum(p => ({...p, comments: [...p.comments, next]}));
                            setCommentText('');
                          }}>Publicar respuesta</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="personal-center" style={{backgroundImage: `url(${process.env.PUBLIC_URL + '/mockup/3.jpg'})`}}>
                  <div className="personal-overlay">
                    <h2 className="personal-title">Deportes personales</h2>
                    <p className="personal-desc">Inicia sesión para ver y participar en este espacio.</p>
                    <div className="personal-actions">
                      <button className="btn btn-outline" onClick={() => { window.location.hash = '#/register'; }}>Unirme</button>
                      <button className="btn btn-primary" onClick={() => { window.location.hash = '#/login'; }}>Iniciar sesión</button>
                    </div>
                  </div>
                </div>
              )
            ) : (
              <>

            <div className="topics-controls">
              <div className="tabs">
                <button className={`tab ${filter==='recent'?'active':''}`} onClick={() => setFilter('recent')}>Más recientes</button>
                <button className={`tab ${filter==='active'?'active':''}`} onClick={() => setFilter('active')}>Más activos</button>
              </div>
                <div className="register-cta">
                  {loggedIn ? (
                    <button className="btn btn-primary" onClick={() => setShowCreate(true)}>Crear nuevo tema</button>
                  ) : (
                    <button className="btn btn-primary" onClick={() => { window.location.hash = '#/register'; }}>Regístrate ahora</button>
                  )}
                </div>
            </div>

            <div className="topics-list">
              {filteredTopics.map(t => (
                <article key={t.id} className="topic-card">
                  <div className="topic-row">
                    <div className="topic-main">
                      <h3 className="topic-title">
                        <a href={`#/topic/${t.id}`} onClick={(e) => { e.preventDefault(); window.location.hash = `#/topic/${t.id}`; }}>
                          {t.title}
                        </a>
                      </h3>
                      <div className="topic-by">por {t.author} · {t.date}</div>
                    </div>

                    <div className="topic-stats">
                      <div className="stat responses">{t.responses} respuestas</div>
                      <div className="stat views">{t.views} vistas</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            
            {showCreate && (
              <div className="modal" role="dialog" aria-modal="true">
                <div className="modal-inner">
                  <h3>Crear nuevo tema</h3>
                  <form className="create-topic-form" onSubmit={(e) => {
                    e.preventDefault();
                    const id = Date.now();
                    const author = userName || 'Usuario';
                    const date = new Date().toISOString().slice(0,10);
                    const topic = {
                      id,
                      title: newTopic.title || 'Sin título',
                      forum: newTopic.forum || 'General',
                      activity: 0,
                      author,
                      date,
                      responses: 0,
                      views: 0,
                      content: newTopic.content || '',
                      comments: []
                    };
                    setTopics(prev => [topic, ...prev]);
                    setNewTopic({ title: '', forum: '', content: '' });
                    setShowCreate(false);
                  }}>
                    <div className="form-group">
                      <label className="form-label">Título</label>
                      <input
                        className="form-input"
                        required
                        value={newTopic.title}
                        onChange={e => setNewTopic(n => ({...n, title: e.target.value}))}
                        placeholder="Escribe el título del tema"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Foro</label>
                      <select
                        className="form-select"
                        value={newTopic.forum}
                        onChange={e => setNewTopic(n => ({...n, forum: e.target.value}))}
                      >
                        <option value="">Seleccionar foro</option>
                        {Array.from(new Set([...sports, ...categories])).map((f, i) => (
                          <option key={i} value={f}>{f}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Contenido</label>
                      <textarea
                        className="form-textarea"
                        value={newTopic.content}
                        onChange={e => setNewTopic(n => ({...n, content: e.target.value}))}
                        placeholder="Escribe el contenido del tema..."
                      />
                    </div>

                    <div className="form-actions">
                      <button className="btn btn-primary" type="submit">Publicar</button>
                      <button type="button" className="btn btn-outline" onClick={() => setShowCreate(false)}>Cancelar</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
              </>
            ) }
          </section>

          <aside className="right-panel">
            <div className="right-panel-section">
              <h4>Temas populares</h4>
              <ul className="popular-list">
                {popular.map((p, i) => (
                  <li key={i} className="popular-item">
                    <a href={`#p-${i}`} onClick={() => alert('Abrir tema: '+p.title)}>{p.title}</a>
                    <div className="popular-meta">
                      <span className="responses">Respuestas: {p.responses}</span>
                      <span className="popular-views">{p.views} vistas</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="divider" />

            <div className="right-panel-section">
              <h4>Últimos comentarios</h4>
              <ul className="comments-list">
                {latestComments.map((c, i) => (
                  <li key={i} className="comment-item">
                    <div className="comment-text">{c.excerpt}</div>
                    <div className="comment-meta">{c.user} · <span className="comment-location">{c.location}</span></div>
                  </li>
                ))}
              </ul>
            </div>

            {!loggedIn && (
              <div className="create-account-cta">
                <p>Participa</p>
                <button className="btn btn-primary" onClick={() => { window.location.hash = '#/register'; }}>Crear cuenta</button>
              </div>
            )}
          </aside>
        </main>

        {showAbout && (
          <div className="modal" role="dialog" aria-modal="true">
            <div className="modal-inner">
                <h3>Sobre SportsForum</h3>
                <p>SportForum es un foro donde los estudiantes de la Escuela Colombiana de Ingeniera Julio Garavito puedan expresar sus pensamientos frente al deporte en la universidad.</p>
                <div className="modal-actions"><button className="btn" onClick={() => setShowAbout(false)}>Cerrar</button></div>
              </div>
          </div>
        )}

        {/* profile modal removed: profile moved to separate page /profile */}
      </div>
    </div>
  );
}
