import React, { useEffect, useState } from 'react';
import '../App.css';

export default function Topic({ matchId }) {
  // matchId is optional; if not provided, parse from hash
  const parseId = () => {
    const h = window.location.hash || '';
    const m = h.match(/#\/topic\/(\d+)/);
    if (m) return parseInt(m[1], 10);
    if (matchId) return Number(matchId);
    return null;
  };

  const [topic, setTopic] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loggedIn, setLoggedIn] = useState(Boolean(localStorage.getItem('sf_logged')));
  const [userName, setUserName] = useState(localStorage.getItem('sf_user') || '');

  useEffect(() => {
    const id = parseId();
    if (!id) return;
    try {
      const raw = localStorage.getItem('sf_topics');
      const list = raw ? JSON.parse(raw) : [];
      const t = list.find(x => Number(x.id) === Number(id));
      if (t) {
        setTopic(t);
        setComments(t.comments || []);
        // increment views for anonymous visitors only
        if (!localStorage.getItem('sf_logged')) {
          t.views = (t.views || 0) + 1;
          // update storage
          const updated = list.map(x => x.id === t.id ? t : x);
          localStorage.setItem('sf_topics', JSON.stringify(updated));
          setTopic({...t});
        }
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    const onLogin = () => { setLoggedIn(true); setUserName(localStorage.getItem('sf_user') || ''); };
    const onLogout = () => { setLoggedIn(false); setUserName(''); };
    window.addEventListener('sf-login', onLogin);
    window.addEventListener('sf-logout', onLogout);
    return () => {
      window.removeEventListener('sf-login', onLogin);
      window.removeEventListener('sf-logout', onLogout);
    };
  }, []);

  if (!topic) return (<div className="container"><p>Tema no encontrado.</p></div>);

  const submitComment = (e) => {
    e.preventDefault();
    if (!loggedIn) {
      window.location.hash = '#/login';
      return;
    }
    if (!commentText.trim()) return;
    const c = { user: userName || 'Usuario', date: new Date().toISOString().slice(0,10), text: commentText.trim() };
    const raw = localStorage.getItem('sf_topics');
    const list = raw ? JSON.parse(raw) : [];
    const updated = list.map(x => {
      if (x.id === topic.id) {
        const comments = x.comments ? [...x.comments, c] : [c];
        return { ...x, comments, responses: (x.responses||0) + 1 };
      }
      return x;
    });
    localStorage.setItem('sf_topics', JSON.stringify(updated));
    setComments(prev => [...prev, c]);
    setCommentText('');
    // update local topic copy
    setTopic(prev => ({...prev, responses: (prev.responses||0) + 1}));
  };

  return (
    <div className="container" style={{padding: '24px 0'}}>
      <div className="topic-detail-card">
        <h2>{topic.title}</h2>
        <div className="topic-meta">Foro: {topic.forum} · Por {topic.author} · {topic.date}</div>
        <div className="topic-content">{topic.content || <em>Sin contenido.</em>}</div>
        <div style={{marginTop:12, color:'var(--subtitle)'}}>{topic.responses || 0} respuestas · {topic.views || 0} vistas</div>

        <div className="divider" style={{margin:'16px 0'}} />

        <div>
          <h4>Comentarios</h4>
          {comments.length === 0 && <p className="small-text">Sé el primero en comentar.</p>}
          <ul className="comments-list">
            {comments.map((c, i) => (
              <li key={i} className="comment-item">
                <div className="comment-text">{c.text}</div>
                <div className="comment-meta">{c.user} · {c.date}</div>
              </li>
            ))}
          </ul>
        </div>

        <div style={{marginTop:12}}>
          {loggedIn ? (
            <form onSubmit={submitComment}>
              <textarea value={commentText} onChange={e => setCommentText(e.target.value)} className="form-textarea" placeholder="Escribe tu comentario..." />
              <div style={{marginTop:8}}><button className="btn btn-primary" type="submit">Comentar</button></div>
            </form>
          ) : (
            <p className="small-text">Para comentar debes <a href={`#/login`} className="link-accent">iniciar sesión</a>.</p>
          )}
        </div>
      </div>
    </div>
  );
}
