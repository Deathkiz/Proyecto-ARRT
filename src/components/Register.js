import React, { useState } from 'react';
import '../App.css';

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="register-page container">
      <div className="register-card">
        <h2>Crear cuenta</h2>
        <p className="register-sub">Usa tu correo institucional para unirte al foro de estudiantes.</p>
        <form onSubmit={(e) => {
            e.preventDefault();
            const name = (e.target.name.value || '').trim();
            const email = (e.target.email.value || '').trim();
            // Save user info to localStorage so header can greet by name
            localStorage.setItem('sf_logged', '1');
            localStorage.setItem('sf_user', name || (email.split('@')[0] || 'Usuario'));
            localStorage.setItem('sf_user_email', email);
            window.dispatchEvent(new Event('sf-login'));
            window.location.hash = '#/';
          }}>
          <label>
            Nombre completo
            <input name="name" type="text" required placeholder="Ej. Juan Pérez" />
          </label>

          <label>
            Correo institucional
            <input name="email" type="email" required placeholder="@mail.escuelaing.edu.co" />
          </label>

          <label className="password-row">
            Contraseña
            <div className="password-field">
              <input
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="Escribe tu contraseña"
              />
              <button
                type="button"
                className="show-pass"
                aria-pressed={showPassword}
                onClick={() => setShowPassword(s => !s)}
              >{showPassword ? 'Ocultar' : 'Mostrar'}</button>
            </div>
          </label>

          <div className="register-actions">
            <button className="btn btn-primary full-width" type="submit">Registrarme</button>
            <button type="button" className="btn btn-outline" onClick={() => { window.location.hash = '#/'; }}>Cancelar</button>
          </div>

          <div className="register-foot">
            <p className="small-text">Al registrarse aceptas las <a href={`#/rules`} className="link-accent">normas del foro.</a></p>
            <p className="small-text">¿Ya tienes cuenta? <a href={`#/login`} className="link-accent">Inicia sesión.</a></p>
          </div>
        </form>
      </div>
    </div>
  );
}
