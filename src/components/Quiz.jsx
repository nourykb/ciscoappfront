import React, { useState } from 'react';
import { QUESTIONS_DB } from '../data/questions';

function Quiz({ currentLevel, onFinish, onBack }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(20); // Le joueur commence avec 20 pièces
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false); // Pour tricher/voir la réponse

  const questions = QUESTIONS_DB[currentLevel];

  const handleAnswer = (selectedOption) => {
    if (feedback) return;

    const isCorrect = selectedOption === questions[currentIdx].answer;

    if (isCorrect) {
      setFeedback('correct');
      setScore(score + 100);
      setCoins(coins + 5); // Gagne 5 pièces par bonne réponse
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      setFeedback(null);
      setShowHint(false); // Cacher l'indice pour la prochaine question
      if (currentIdx + 1 < questions.length) {
        setCurrentIdx(currentIdx + 1);
      } else {
        onFinish(score + (isCorrect ? 100 : 0), questions.length);
      }
    }, 1200);
  };

  // FONCTION POUR ACHETER LA RÉPONSE
  const buyHint = () => {
    if (coins >= 10) {
      setCoins(coins - 10);
      setShowHint(true); // Active l'affichage de la réponse
    } else {
      alert("Pas assez d'argent ! Gagne des points d'abord.");
    }
  };

  return (
    <div className="quiz-screen fun-theme">
      {/* HUD : Argent et Score */}
      <div className="quiz-hud">
        <button className="back-btn-round" onClick={onBack}>⬅</button>

        <div className="stats-row">
          <div className="coin-display">
            <span className="coin-icon">💰</span>
            <span className="coin-value">{coins}</span>
          </div>
          <div className="score-badge">
            <span className="score-val">{score} pts</span>
          </div>
        </div>
      </div>

      <div className="quiz-container-fun glass">
        {/* TOPOLOGIE */}
        <div className="topology-area">
           <div className="router-icon">🌐</div>
           <p className="topo-text">ANALYSE DU PAQUET RÉSEAU...</p>
           <span className="scan-line"></span>
        </div>

        {/* QUESTION */}
        <div className="question-box-fun">
          <h2 className="question-text">{questions[currentIdx].q}</h2>

          <div className="options-grid-fun">
            {questions[currentIdx].options.map((option, i) => (
              <button
                key={i}
                className={`btn-option-fun
                  ${feedback && option === questions[currentIdx].answer ? 'correct-flash' : ''}
                  ${showHint && option === questions[currentIdx].answer ? 'hint-highlight' : ''}
                `}
                onClick={() => handleAnswer(option)}
              >
                {option}
                {showHint && option === questions[currentIdx].answer && " ✅"}
              </button>
            ))}
          </div>
        </div>

        {/* BOUTON BONUS ACHAT RÉPONSE */}
        {!showHint && (
          <button
            className={`btn-hint ${coins < 10 ? 'disabled' : ''}`}
            onClick={buyHint}
          >
            💡 VOIR LA RÉPONSE (-10 💰)
          </button>
        )}
      </div>

      {feedback === 'correct' && <div className="feedback-overlay correct">+5 💰 GÉNIAL !</div>}
      {feedback === 'wrong' && <div className="feedback-overlay wrong">OUPS !</div>}
    </div>
  );
}

export default Quiz;