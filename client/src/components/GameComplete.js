import React from 'react';
import { useNavigate } from 'react-router-dom';
import './GameComplete.css';

const GameComplete = ({ user, currentGame, onReset }) => {
  const navigate = useNavigate();

  const handleReset = () => {
    localStorage.removeItem('user');
    onReset();
    navigate('/');
  };

  return (
    <div className="game-complete-page">
      <div className="complete-container">
        <div className="celebration-animation">
          <div className="emoji">🎉</div>
          <div className="emoji">🌍</div>
          <div className="emoji">✨</div>
        </div>
        
        <h1>Congratulations!</h1>
        <h2>You won and learnt about the environment!</h2>
        
        {user && (
          <div className="user-stats">
            <div className="stat-item">
              <span className="stat-label">Name:</span>
              <span className="stat-value">{user.name}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Total Score:</span>
              <span className="stat-value">{user.score || 0} points</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Waste Sorting:</span>
              <span className="stat-value">
                {user.progress?.wasteSorting?.completed ? '✓ Completed' : 'Not Completed'}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Renewable Energy:</span>
              <span className="stat-value">
                {user.progress?.renewableEnergy?.completed ? '✓ Completed' : 'Not Completed'}
              </span>
            </div>
          </div>
        )}

        <div className="message">
          <p>Great job learning about waste management and renewable energy!</p>
          <p>Keep up the good work in protecting our environment! 🌱</p>
        </div>

        <button className="reset-btn" onClick={handleReset}>
          Play Again
        </button>
      </div>
    </div>
  );
};

export default GameComplete;

