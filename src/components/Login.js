import React from 'react';
import '../App.css';

export default function Login() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value || '';
    const user = email.split('@')[0] || 'Usuario';
    // mark as logged in (simple client-side flag)
    localStorage.setItem('sf_logged', '1');
    localStorage.setItem('sf_user', user);
    // dispatch a custom event so the same window can react
    window.dispatchEvent(new Event('sf-login'));
    window.location.hash = '#/';
  };

  return (
    <div className="register-page container">
      <div className="register-card">
        <h2>Iniciar sesión</h2>
        <p className="register-sub">Ingresa con tu correo institucional para acceder a tu cuenta.</p>
        <form onSubmit={handleSubmit}>
          <label>
            Correo institucional
            <input name="email" type="email" required placeholder="@mail.escuelaing.edu.co" />
          </label>
          <label>
            Contraseña
            <input name="password" type="password" required placeholder="Contraseña" />
          </label>
          <div className="register-actions">
            <button className="btn btn-primary" type="submit">Iniciar sesión</button>
            <button type="button" className="btn btn-outline" onClick={() => { window.location.hash = '#/'; }}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  );
}
