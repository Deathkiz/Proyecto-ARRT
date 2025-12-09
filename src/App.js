
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';
import ActionPanel from './controls/ActionPanel';
import Landing1 from './components/Landing1';
import Register from './components/Register';
import Login from './components/Login';
import Rules from './components/Rules';
import React, { useCallback, useEffect, useState } from 'react';
import Topic from './components/Topic';
import Profile from './components/Profile';
import EditProfile from './components/EditProfile';

function App() {
  const imageUrl = process.env.PUBLIC_URL + '/images/SportsForum.jpeg';
  const [route, setRoute] = useState(window.location.hash.replace('#', '') || '/');

  useEffect(() => {
    const handler = () => setRoute(window.location.hash.replace('#', '') || '/');
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  const onToggleResponsive = useCallback(() => {
    document.body.classList.toggle('responsive-enabled');
    alert('Responsividad mejorada: ' + (document.body.classList.contains('responsive-enabled') ? 'Activada' : 'Desactivada'));
  }, []);

  const onApplyPalette = useCallback(() => {
    // apply palette class
    const applied = document.body.classList.toggle('palette-applied');
    // Font is loaded locally from public/Font/Inter; no external injection required
    alert('Paleta aplicada: ' + (applied ? 'Sí' : 'No'));
  }, []);

  return (
    <div className="site">
      {route === '/' && <Landing1 />}
      {route === '/register' && <Register />}
      {route === '/login' && <Login />}
      {route === '/rules' && <Rules />}
      {route === '/profile' && <Profile />}
      {route === '/profile/edit' && <EditProfile />}
      {route.startsWith('/topic/') && <Topic />}
    </div>
  );
}

export default App;
