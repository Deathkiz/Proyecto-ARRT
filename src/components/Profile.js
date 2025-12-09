import React, { useMemo, useState } from 'react';
import '../App.css';

export default function Profile() {
  const userName = localStorage.getItem('sf_user') || 'Usuario';
  const email = localStorage.getItem('sf_user_email') || '';

  // load topics from localStorage
  const topics = useMemo(() => {
    try {
      const raw = localStorage.getItem('sf_topics');
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }, []);

  const createdTopics = useMemo(() => topics.filter(t => (t.author || '').toString() === userName), [topics, userName]);
  const createdCount = createdTopics.length;
  const responsesCount = createdTopics.reduce((s, t) => s + (t.responses || (t.comments ? t.comments.length : 0)), 0);

  // recent replies by this user
  const recentReplies = useMemo(() => {
    const replies = [];
    topics.forEach(t => {
      (t.comments || []).forEach(c => {
        if ((c.author || '') === userName) replies.push({ topic: t, comment: c });
      });
    });
    // newest last => sort by comment.time desc
    return replies.sort((a,b) => (b.comment.time || 0) - (a.comment.time || 0));
  }, [topics, userName]);

  function timeAgo(ts) {
    if (!ts) return '';
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / (1000 * 60));
    if (mins < 60) return `hace ${mins}m`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `hace ${hours}h`;
    const days = Math.floor(hours / 24);
    return `hace ${days}d`;
  }

  const storedSubtitle = localStorage.getItem('sf_user_subtitle') || 'Estudiante · Escuela Colombiana de Ingeniería';
  const storedFavs = (() => {
    try { return JSON.parse(localStorage.getItem('sf_user_favs') || 'null') || null; } catch(e){ return null; }
  })();

  const [imgError, setImgError] = useState(false);

  const favoriteSports = useMemo(() => {
    // try to infer favorites from created topics forums; if none, fallback to sample list
    const byForum = Array.from(new Set(createdTopics.map(t => t.forum).filter(Boolean)));
    const fallback = ['Fútbol', 'Baloncesto', 'Atletismo', 'Voleibol'];
    const base = storedFavs && Array.isArray(storedFavs) && storedFavs.length ? storedFavs : (byForum.length ? byForum : fallback);
    if (!base.includes('Voleibol')) base.push('Voleibol');
    return base;
  }, [createdTopics]);

  return (
    <div className="profile-page container">
      <div className="profile-grid">
        <aside className="profile-left">
          {!imgError ? (
            <img
              src={process.env.PUBLIC_URL + '/images/4.jpg'}
              onError={(e) => { setImgError(true); }}
              alt="perfil"
              className="profile-photo"
            />
          ) : (
            <div className="profile-photo fallback-initials">{(userName||'U').split(' ').map(s=>s[0]).slice(0,2).join('').toUpperCase()}</div>
          )}

          <h3 className="profile-name-left">{userName}</h3>
          <div className="profile-subtitle">{storedSubtitle}</div>

          <div className="profile-favs">
            <div className="fav-subtitle">Deportes favoritos</div>
            {favoriteSports.map((s, i) => (
              <span key={i} className="fav-chip" aria-hidden>{s}</span>
            ))}
          </div>

          <div style={{marginTop:12}}>
            <button className="btn btn-edit" onClick={() => { window.location.hash = '#/profile/edit'; }}>Editar perfil</button>
          </div>
        </aside>

        <section className="profile-center">
          <div className="profile-activity-header">
            <div>
              <h2>Actividad de {userName}</h2>
              <div className="center-subtitle">Temas creados</div>
            </div>
            <div className="profile-stats">
              <div className="stat-item"><div className="stat-num">{createdCount}</div><div className="stat-label">Temas</div></div>
              <div className="stat-item"><div className="stat-num">{responsesCount}</div><div className="stat-label">Respuestas</div></div>
            </div>
          </div>

          <div className="created-topics">
            {createdTopics.map(t => (
              <article key={t.id} className="topic-card">
                <h3 className="topic-title"><a href={`#/topic/${t.id}`} onClick={(e) => { e.preventDefault(); window.location.hash = `#/topic/${t.id}`; }}>{t.title}</a></h3>
                <div className="topic-meta small-meta">{t.forum} · {t.date} · {t.responses} respuestas · {t.views} vistas</div>
              </article>
            ))}
          </div>

          <div className="divider" />

          <div className="recent-replies">
            <h3>Respuestas recientes</h3>
            {recentReplies.map((r, i) => (
              <div key={i} className="reply-box">
                <div className="reply-topic small-meta">En: <a href={`#/topic/${r.topic.id}`} onClick={(e) => { e.preventDefault(); window.location.hash = `#/topic/${r.topic.id}`; }}>{r.topic.title}</a> · <span className="reply-time">{timeAgo(r.comment.time)}</span></div>
                <div className="reply-text">{r.comment.text}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
