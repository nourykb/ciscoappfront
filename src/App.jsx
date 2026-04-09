import React, { useState } from 'react';
import Login from './components/Login';
import GameMap from './components/GameMap';
import Quiz from './components/Quiz';
import './App.css';

function App() {
  const [screen, setScreen] = useState('login');
  const [user, setUser] = useState({ nom: '', prenom: '', filiere: '' });
  const [progression, setProgression] = useState(1);
  const [currentLevel, setCurrentLevel] = useState(null);

  const handleFinishQuiz = (finalScore, total) => {
    if (finalScore >= total / 2) {
      alert(`Bravo ! ${finalScore}/${total}`);
      if (currentLevel === progression && progression < 3) {
        setProgression(progression + 1);
      }
    } else {
      alert("Échec. Réessaie !");
    }
    setScreen('map');
  };

  return (
    <div className="App">
      {screen === 'login' && (
        <Login user={user} setUser={setUser} onLogin={() => setScreen('map')} />
      )}

      {screen === 'map' && (
        <GameMap
          user={user}
          progression={progression}
          onStartLevel={(num) => { setCurrentLevel(num); setScreen('quiz'); }}
          onLogout={() => setScreen('login')}
        />
      )}

      {screen === 'quiz' && (
        <Quiz
          currentLevel={currentLevel}
          onFinish={handleFinishQuiz}
          onBack={() => setScreen('map')}
        />
      )}
    </div>
  );
}

export default App;