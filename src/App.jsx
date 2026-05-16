import { useState } from 'react'
import Home from './components/Home'
import GameMode from './components/GameMode'
import GameIntro from './components/GameIntro'

function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'intro' | 'game'
  const [gameConfig, setGameConfig] = useState(null); // { inicio, fin, limitePasos }

  const handleStartGame = (config) => {
    setGameConfig(config);
    setCurrentView('intro');
  };

  const handleGoHome = () => {
    setCurrentView('home');
    setGameConfig(null);
  };

  return (
    <>
      {currentView === 'home' && (
        <Home onStartGame={handleStartGame} />
      )}
      {currentView === 'intro' && gameConfig && (
        <GameIntro 
          inicio={gameConfig.inicio} 
          fin={gameConfig.fin} 
          onComplete={() => setCurrentView('game')} 
        />
      )}
      {currentView === 'game' && gameConfig && (
        <GameMode 
          config={gameConfig} 
          onGoHome={handleGoHome} 
          onRestart={() => {
            // Fuerza un re-render del juego limpio
            const config = {...gameConfig};
            setGameConfig(null);
            setTimeout(() => setGameConfig(config), 0);
          }}
        />
      )}
    </>
  )
}

export default App
