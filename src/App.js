import React, { useCallback } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';
import ActionPanel from './controls/ActionPanel';
import Landing1 from './components/Landing1';

function App() {
  const imageUrl = process.env.PUBLIC_URL + '/images/SportsForum.jpeg';

  const onToggleResponsive = useCallback(() => {
    document.body.classList.toggle('responsive-enabled');
    alert('Responsividad mejorada: ' + (document.body.classList.contains('responsive-enabled') ? 'Activada' : 'Desactivada'));
  }, []);

  const onApplyPalette = useCallback(() => {
    // apply palette class
    const applied = document.body.classList.toggle('palette-applied');
    if (applied) {
      // inject Google Font (only once)
      if (!document.getElementById('gf-sportsforum')) {
        const link = document.createElement('link');
        link.id = 'gf-sportsforum';
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap';
        document.head.appendChild(link);
      }
    }
    alert('Paleta y fuente: ' + (applied ? 'Aplicada' : 'Removida'));
  }, []);

  return (
    <div className="site">
      {/* Render Landing1 as the initial page exactly as provided. */}
      <Landing1 />
    </div>
  );
}

export default App;
