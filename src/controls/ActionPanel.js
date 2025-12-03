import React from 'react';

export default function ActionPanel({ onToggleResponsive, onApplyPalette }) {
  return (
    <div className="action-panel container">
      <h4>Acciones</h4>
      <div className="actions">
        <button className="btn" onClick={onToggleResponsive}>Afina responsividad</button>
        <button className="btn" onClick={onApplyPalette}>Aplicar paleta y fuente</button>
      </div>
    </div>
  );
}
