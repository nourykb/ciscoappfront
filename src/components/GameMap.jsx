import React from 'react';

function GameMap({ user, progression, onStartLevel, onLogout }) {
  const levels = [1, 2, 3];

  return (
    <div className="game-map-container">
      {/* HUD : Barre de score en haut style jeu mobile */}
      <div className="game-hud">
        <div className="player-badge">
          <div className="avatar-circle">⚡</div>
          <div className="player-text">
            <span className="name">{user.prenom}</span>
            <span className="rank"> Réseau</span>
          </div>
        </div>
        <div className="filiere-pill">{user.filiere}</div>
        <button className="quit-btn" onClick={onLogout}>✕</button>
      </div>

      <div className="scrollable-map">
        {/* Décors de fond amusants */}
        <div className="cloud c1">✉️</div>
        <div className="cloud c2">🌐</div>
        <div className="packet p1">✉️</div>

        <div className="path-wrapper">
          {/* Ligne courbe entre les niveaux */}
          <svg className="svg-path" viewBox="0 0 200 600">
            <path d="M150,550 Q200,400 100,300 T50,50" fill="none" stroke="white" strokeWidth="6" strokeDasharray="15" opacity="0.3" />
          </svg>

          {levels.reverse().map((num) => (
            <div
              key={num}
              className={`level-island pos-${num} ${num <= progression ? 'active' : 'locked'}`}
              onClick={() => onStartLevel(num)}
            >
              <div className="island-platform">
                <div className="node-3d">
                  {num <= progression ? <span className="level-num">{num}</span> : "🔒"}
                </div>
                {num < progression && <div className="stars-row">⭐⭐⭐</div>}
                <div className="label-plate">NIVEAU {num}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bottom-bar">
        🚀 Prêt pour le prochain bond réseau ?
      </div>
    </div>
  );
}

export default GameMap;