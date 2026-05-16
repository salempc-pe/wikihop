import { useState, useEffect, useRef } from 'react';
import { obtenerContenidoArticulo } from '../api/wikipediaApi';
import { generarArteWiki } from '../api/geminiApi';
import WikiArt from './WikiArt';
import GameResult from './GameResult';
import './GameMode.css';

export default function GameMode({ config, onGoHome, onRestart }) {
  const { inicio, fin, limitePasos } = config;
  
  const [historial, setHistorial] = useState([inicio]);
  const [pasoActual, setPasoActual] = useState(0);
  const [articuloActual, setArticuloActual] = useState(inicio);
  const [contenidoHtml, setContenidoHtml] = useState('');
  const [cargando, setCargando] = useState(true);
  const [estadoJuego, setEstadoJuego] = useState('jugando'); // 'jugando' | 'victoria' | 'derrota'
  
  // Nuevos estados para el Arte SVG
  const [arteData, setArteData] = useState(null);
  const [cargandoArte, setCargandoArte] = useState(false);
  const [errorArte, setErrorArte] = useState(false);
  
  const contentRef = useRef(null);

  useEffect(() => {
    cargarArticulo(inicio);
  }, [inicio]);

  const cargarArticulo = async (titulo) => {
    setCargando(true);
    setContenidoHtml('');
    
    try {
      // 1. Obtener contenido HTML
      const { html } = await obtenerContenidoArticulo(titulo);
      setContenidoHtml(html);
      
      // 2. Disparar generación de SVG (ahora manejada vía React State)
      setCargandoArte(true);
      setErrorArte(false);
      setArteData(null);

      generarArteWiki(titulo).then(json => {
        // Solo actualizar si el juego no ha terminado mientras cargaba
        if(estadoJuego === 'jugando') {
            setArteData(json);
        }
        setCargandoArte(false);
      }).catch(err => {
        console.warn("Arte no generado, activando fallback visual.", err);
        setErrorArte(true);
        setCargandoArte(false);
      });

    } catch (error) {
      setContenidoHtml(`<p class="error-texto">Error al cargar el artículo. Intenta con otro enlace.</p>`);
    } finally {
      setCargando(false);
    }
  };

  // Interceptar clics en enlaces
  useEffect(() => {
    if (!contentRef.current) return;

    const handleLinkClick = (e) => {
      const link = e.target.closest('.wiki-link');
      if (!link) return;
      e.preventDefault();

      if (estadoJuego !== 'jugando') return;

      const nuevoTitulo = link.getAttribute('data-wiki-titulo');
      if (nuevoTitulo) {
        avanzarPaso(nuevoTitulo);
      }
    };

    contentRef.current.addEventListener('click', handleLinkClick);
    return () => {
      if (contentRef.current) {
        contentRef.current.removeEventListener('click', handleLinkClick);
      }
    };
  }, [contenidoHtml, estadoJuego, limitePasos, fin]);

  const avanzarPaso = (nuevoTitulo) => {
    const nuevoPaso = pasoActual + 1;
    setPasoActual(nuevoPaso);
    
    const nuevoHistorial = [...historial, nuevoTitulo];
    setHistorial(nuevoHistorial);
    setArticuloActual(nuevoTitulo);

    // Comprobar victoria
    if (nuevoTitulo.toLowerCase() === fin.toLowerCase()) {
      setEstadoJuego('victoria');
      return;
    }

    // Comprobar derrota
    if (limitePasos && nuevoPaso >= limitePasos) {
      setEstadoJuego('derrota');
      return;
    }

    // Continuar jugando
    cargarArticulo(nuevoTitulo);
    // Scroll al inicio suave
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="game-container fade-in">
      
      {/* HEADER FIJO */}
      <header className="game-header">
        <div className="header-info">
          <span className="wiki-brand">[WikiHop]</span>
          <span className="step-counter">
            Paso {pasoActual}/{limitePasos || '∞'}
          </span>
          <span className="destination">→ {fin}</span>
        </div>
        <button className="btn-rendirse" onClick={() => setEstadoJuego('derrota')}>
          (Rendirse)
        </button>
      </header>

      {/* HISTORIAL */}
      <div className="history-scroller">
        {historial.join(' → ')}
      </div>

      {/* ÁREA DE JUEGO */}
      <div className="play-area">
        <div className="art-zone">
          <WikiArt artData={arteData} loading={cargandoArte} error={errorArte} />
        </div>
        
        <h1 className="article-title">{articuloActual.replace(/_/g, ' ')}</h1>

        {cargando ? (
          <div className="loading-state">Cargando...</div>
        ) : (
          <div 
            className="articulo-cuerpo fade-in" 
            ref={contentRef}
            dangerouslySetInnerHTML={{ __html: contenidoHtml }} 
          />
        )}
      </div>

      {/* PANTALLA DE RESULTADO */}
      {estadoJuego !== 'jugando' && (
        <GameResult 
          estado={estadoJuego} 
          historial={historial} 
          inicio={inicio} 
          fin={fin} 
          limitePasos={limitePasos}
          onRestart={onRestart}
          onGoHome={onGoHome}
        />
      )}

    </div>
  );
}
