import './GameResult.css';

export default function GameResult({ estado, historial, inicio, fin, limitePasos, onRestart, onGoHome }) {
  const pasosDados = historial.length - 1; // El inicio no cuenta como paso

  return (
    <div className="game-result-overlay fade-in">
      <div className="game-result-modal">
        {estado === 'victoria' ? (
          <>
            <h2 className="resultado-titulo">✦ ¡Lo lograste! ✦</h2>
            <div className="resultado-camino">
              {inicio} → {fin}
            </div>
            <div className="resultado-stats">
              <p>Pasos: {pasosDados}</p>
            </div>
            <div className="resultado-acciones">
              <button onClick={onRestart}>Jugar de nuevo</button>
              <button onClick={onGoHome}>Cambiar modo</button>
              <button onClick={() => {
                const text = `¡Completé el reto en WikiHop!\n${inicio} → ${fin} en ${pasosDados} pasos.\nRecorrido: ${historial.join(' → ')}`;
                navigator.clipboard.writeText(text);
                alert('¡Copiado al portapapeles!');
              }}>Compartir</button>
            </div>
          </>
        ) : (
          <>
            <h2 className="resultado-titulo">El camino se cerró.</h2>
            <div className="resultado-camino">
              Llegaste hasta: {historial[historial.length - 1]}
            </div>
            {limitePasos && (
              <div className="resultado-stats">
                <p>Se agotaron los {limitePasos} pasos.</p>
              </div>
            )}
            
            <div className="resultado-historial-completo">
              <p>Tu recorrido:</p>
              <p className="recorrido-texto">{historial.join(' → ')}</p>
            </div>

            <div className="resultado-acciones">
              <button onClick={onRestart}>Reintentar</button>
              <button onClick={onGoHome}>Cambiar modo</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
