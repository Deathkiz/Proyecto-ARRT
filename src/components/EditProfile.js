import React, { useState, useMemo } from 'react';
import '../App.css';

export default function EditProfile() {
  const currentName = localStorage.getItem('sf_user') || '';
  const currentEmail = localStorage.getItem('sf_user_email') || '';
  const currentSubtitle = localStorage.getItem('sf_user_subtitle') || '';
  const currentFavs = (() => { try { return JSON.parse(localStorage.getItem('sf_user_favs') || 'null') || []; } catch(e){ return []; } })();

  const [name, setName] = useState(currentName);
  const [subtitle, setSubtitle] = useState(currentSubtitle);
  const [favs, setFavs] = useState(currentFavs.length ? currentFavs : ['Fútbol','Baloncesto','Atletismo','Voleibol']);

  const topics = useMemo(() => {
    try { const raw = localStorage.getItem('sf_topics'); return raw ? JSON.parse(raw) : []; } catch(e){ return []; }
  }, []);

  function save() {
    localStorage.setItem('sf_user', name || 'Usuario');
    localStorage.setItem('sf_user_subtitle', subtitle || 'Estudiante · Escuela Colombiana de Ingeniería');
    localStorage.setItem('sf_user_favs', JSON.stringify(favs));
    window.dispatchEvent(new Event('sf-login'));
    window.location.hash = '#/profile';
  }

  function removeTopic(id) {
    if (!window.confirm('Eliminar tema? Esta acción no se puede deshacer.')) return;
    const remaining = topics.filter(t => t.id !== id);
    localStorage.setItem('sf_topics', JSON.stringify(remaining));
    // refresh page
    window.location.reload();
  }

  function removeComment(topicId, commentId) {
    if (!window.confirm('Eliminar comentario?')) return;
    const modified = topics.map(t => {
      if (t.id === topicId) {
        return { ...t, comments: (t.comments||[]).filter(c => c.id !== commentId) };
      }
      return t;
    });
    localStorage.setItem('sf_topics', JSON.stringify(modified));
    window.location.reload();
  }

  return (
    <div className="register-page container">
      <div className="register-card">
        <h2>Editar perfil</h2>
        <form onSubmit={(e) => { e.preventDefault(); save(); }}>
          <label>Nombre completo<input value={name} onChange={e=>setName(e.target.value)} required /></label>
          <label>Correo institucional (no editable)<input value={currentEmail} disabled /></label>
          <label>Subtítulo<input value={subtitle} onChange={e=>setSubtitle(e.target.value)} placeholder="Ej. Estudiante · Ingeniería" /></label>

          <label>Deportes favoritos (separados por coma)
            <input value={favs.join(', ')} onChange={e => setFavs(e.target.value.split(',').map(s=>s.trim()).filter(Boolean))} />
          </label>

          <div className="register-actions">
            <button className="btn btn-primary" type="submit">Guardar</button>
            <button type="button" className="btn btn-outline" onClick={() => window.location.hash = '#/profile'}>Cancelar</button>
          </div>
        </form>

        <div style={{marginTop:18}}>
          <h3>Gestionar mis temas y comentarios</h3>
          {topics.filter(t => t.author === currentName).map(t => (
            <div key={t.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8, marginTop:8}}>
              <div style={{flex:1}}>{t.title} <div className="small-meta">{t.forum} · {t.date}</div></div>
              <div><button className="btn btn-outline" onClick={() => removeTopic(t.id)}>Eliminar tema</button></div>
            </div>
          ))}

          <h4 style={{marginTop:12}}>Mis comentarios</h4>
          {topics.flatMap(t => (t.comments||[]).filter(c => c.author === currentName).map(c => ({ topic: t, comment: c }))).map(rc => (
            <div key={rc.comment.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8, marginTop:8}}>
              <div style={{flex:1}}><div className="small-meta">En: {rc.topic.title}</div><div>{rc.comment.text}</div></div>
              <div><button className="btn btn-outline" onClick={() => removeComment(rc.topic.id, rc.comment.id)}>Eliminar</button></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
