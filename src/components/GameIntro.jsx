import { useState, useEffect } from 'react';
import './GameIntro.css';

export default function GameIntro({ inicio, fin, onComplete }) {
  const [fase, setFase] = useState('origin'); // 'origin' | 'journey' | 'destination' | 'exit'

  useEffect(() => {
    const timer1 = setTimeout(() => setFase('journey'), 2000);
    const timer2 = setTimeout(() => setFase('destination'), 4000);
    const timer3 = setTimeout(() => setFase('exit'), 6000);
    const timer4 = setTimeout(() => onComplete(), 7000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  const nombreInicio = inicio.replace(/_/g, ' ');
  const nombreFin = fin.replace(/_/g, ' ');

  return (
    <div className={`intro-overlay ${fase}`}>
      <div className="intro-content">
        {fase === 'origin' && (
          <div className="word-reveal from">
            <span className="label">DESDE</span>
            <h2 className="word">{nombreInicio}</h2>
          </div>
        )}

        {fase === 'journey' && (
          <div className="journey-animation">
             <div className="travel-line"></div>
          </div>
        )}

        {fase === 'destination' && (
          <div className="word-reveal to">
            <span className="label">HASTA</span>
            <h2 className="word meta">{nombreFin}</h2>
          </div>
        )}
      </div>

      <button className="btn-skip" onClick={onComplete}>
        Omitir ›
      </button>
    </div>
  );
}
