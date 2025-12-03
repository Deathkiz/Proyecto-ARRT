import React from 'react';

export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="brand">SportsForum</div>
        <nav className="menu">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <button className="btn btn-outline">Login</button>
        </nav>
      </div>
    </header>
  );
}
