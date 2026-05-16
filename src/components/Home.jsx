import { useState } from 'react';
import { PARES_NORMALES, PARES_DESAFIO } from '../gameConstants';
import { validarArticulo } from '../api/wikipediaApi';
import './Home.css';

export default function Home({ onStartGame }) {
  const [modoDesafio, setModoDesafio] = useState(false);
  const [modoPersonalizado, setModoPersonalizado] = useState(false);
  
  // Estado para el modo personalizado
  const [inicio, setInicio] = useState('');
  const [destino, setDestino] = useState('');
  const [activarLimite, setActivarLimite] = useState(false);
  const [limite, setLimite] = useState(10);
  const [errorValidacion, setErrorValidacion] = useState('');
  const [validando, setValidando] = useState(false);

  const iniciarNormal = () => {
    const par = PARES_NORMALES[Math.floor(Math.random() * PARES_NORMALES.length)];
    onStartGame({
      inicio: par.inicio,
      fin: par.fin,
      limitePasos: null
    });
  };

  const iniciarDesafio = (dificultad) => {
    const data = PARES_DESAFIO[dificultad];
    const par = data.pares[Math.floor(Math.random() * data.pares.length)];
    onStartGame({
      inicio: par.inicio,
      fin: par.fin,
      limitePasos: data.limite
    });
  };

  const iniciarPersonalizado = async (e) => {
    e.preventDefault();
    if(!inicio.trim() || !destino.trim()) return;
    
    setValidando(true);
    setErrorValidacion('');
    
    const validInicio = await validarArticulo(inicio.trim());
    if(!validInicio) {
        setErrorValidacion(`El artículo "${inicio}" no parece ser un destino válido en Wikipedia.`);
        setValidando(false);
        return;
    }

    const validDestino = await validarArticulo(destino.trim());
    if(!validDestino) {
        setErrorValidacion(`El artículo "${destino}" no parece ser un destino válido en Wikipedia.`);
        setValidando(false);
        return;
    }

    onStartGame({
      inicio: validInicio.titulo,
      fin: validDestino.titulo,
      limitePasos: activarLimite ? parseInt(limite, 10) : null
    });
  };

  return (
    <div className="home-container fade-in">
      <header className="home-header">
        <h1>WikiHop</h1>
        <p>Navega el conocimiento. Encuentra el camino.</p>
      </header>

      <div className="modos-container">
        
        {/* Modo Normal */}
        <section className="modo-card">
          <h2>Modo Normal</h2>
          <p>Llega de un artículo al otro en la menor cantidad de clics.</p>
          <button onClick={iniciarNormal}>Jugar Ahora</button>
        </section>

        {/* Modo Desafío */}
        <section className="modo-card">
          <h2>Modo Desafío</h2>
          <p>Más difícil. Menos pasos. ¿Puedes lograrlo?</p>
          {!modoDesafio ? (
             <button onClick={() => {
               setModoDesafio(true);
               setModoPersonalizado(false);
             }}>Elegir Dificultad</button>
          ) : (
            <div className="dificultades fade-in">
              <button onClick={() => iniciarDesafio('facil')}>🟢 Fácil</button>
              <button onClick={() => iniciarDesafio('normal')}>🟡 Normal</button>
              <button onClick={() => iniciarDesafio('dificil')}>🔴 Difícil</button>
              <button onClick={() => iniciarDesafio('extremo')}>⚫ Extremo</button>
            </div>
          )}
        </section>

        {/* Modo Personalizado */}
        <section className="modo-card">
          <h2>Modo Personalizado</h2>
          <p>Crea tu propio reto.</p>
          {!modoPersonalizado ? (
             <button onClick={() => {
               setModoPersonalizado(true);
               setModoDesafio(false);
             }}>Crear Reto</button>
          ) : (
            <form onSubmit={iniciarPersonalizado} className="form-personalizado fade-in">
              <input 
                type="text" 
                placeholder="Artículo de inicio" 
                value={inicio} 
                onChange={e => setInicio(e.target.value)} 
                required 
              />
              <input 
                type="text" 
                placeholder="Artículo de destino" 
                value={destino} 
                onChange={e => setDestino(e.target.value)} 
                required 
              />
              
              <label className="checkbox-limite">
                <input 
                  type="checkbox" 
                  checked={activarLimite} 
                  onChange={e => setActivarLimite(e.target.checked)} 
                />
                Activar límite de pasos
              </label>
              
              {activarLimite && (
                <input 
                  type="number" 
                  min="1" 
                  max="50" 
                  value={limite} 
                  onChange={e => setLimite(e.target.value)} 
                  className="input-limite fade-in"
                />
              )}

              {errorValidacion && <p className="error-texto">{errorValidacion}</p>}
              
              <button type="submit" disabled={validando}>
                {validando ? 'Validando...' : 'Comenzar'}
              </button>
            </form>
          )}
        </section>

      </div>
    </div>
  );
}
