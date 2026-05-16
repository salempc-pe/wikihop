import React from 'react';
import './WikiArt.css';

export default function WikiArt({ artData, loading, error }) {
  
  // Contenido de fallback en ASCII retro (muy minimalista, sin bordes)
  const fallbackAscii = 
` [?]
  .-.
 ( o )
  '-'
 [ WIKIHOP ]`;

  const loadingAscii = 
` . . . .
 . : : .
 . . . .
 ( trazando )`;

  if (loading) {
    return (
      <div className="wiki-art-container loading">
        <pre className="ascii-canvas shimmer-text">{loadingAscii}</pre>
        <div className="art-status-overlay animate-pulse">Trazando glifos...</div>
      </div>
    );
  }

  const rawAscii = artData?.ascii || fallbackAscii;
  const mood = artData?.mood || "";

  return (
    <div className={`wiki-art-container ${!artData ? 'empty' : ''}`}>
      <div className="ascii-canvas-wrapper">
        <pre className="ascii-canvas fade-in-ascii">
          {rawAscii}
        </pre>
      </div>
      
      {mood && <div className="art-status-overlay mood">[{mood}]</div>}
      {error && (
        <div className="art-status-overlay error">
          (Estilo Pergamino)
        </div>
      )}
    </div>
  );
}
