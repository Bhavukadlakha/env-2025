import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './RenewableEnergyGame.css';

const RenewableEnergyGame = ({ user, setUser, onComplete }) => {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [currentStage, setCurrentStage] = useState(0);
  const [draggedItem, setDraggedItem] = useState(null);
  const [showDropZones, setShowDropZones] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const [gameComplete, setGameComplete] = useState(false);

  const stages = [
    {
      id: 0,
      background: '/assests/fe.jpg',
      draggable: {
        id: 'solar',
        name: 'Solar Panel',
        image: '/assests/4-removebg-preview (1).png',
        placed: false
      },
      nextBackground: '/assests/3.jpg'
    },
    {
      id: 1,
      background: '/assests/WhatsApp Image 2025-12-06 at 17.42.24_e43fdfd8.jpg',
      draggable: {
        id: 'windmill',
        name: 'Windmill',
        image: '/assests/6-removebg-preview (2).png',
        placed: false
      },
      nextBackground: '/assests/45.jpg'
    },
    {
      id: 2,
      background: '/assests/WhatsApp Image 2025-12-06 at 17.42.24_4f814cb8.jpg',
      draggable: {
        id: 'hydro',
        name: 'Hydro Power',
        image: '/assests/56-removebg-preview.png',
        placed: false
      },
      nextBackground: '/assests/67.jpg'
    }
  ];

  const [currentStageData, setCurrentStageData] = useState(stages[0]);

  useEffect(() => {
    setCurrentStageData(stages[currentStage]);
  }, [currentStage]);

  const handleDragStart = (e, item) => {
    if (item.placed) return;
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    if (!draggedItem) return;

    const item = currentStageData.draggable;
    if (item.placed) return;

    // Correct drop (any drop in the drop zone is correct for this game)
    setScore(prev => prev + 10);
    setFeedback({ type: 'correct' });
    
    // Update stage data
    const updatedStage = {
      ...currentStageData,
      draggable: { ...item, placed: true }
    };
    setCurrentStageData(updatedStage);

    // Save progress
    try {
      await axios.post('/api/games/progress', {
        userId: user._id,
        gameType: 'renewableEnergy',
        score: score + 10,
        completed: currentStage === stages.length - 1
      });
    } catch (error) {
      console.error('Error saving progress:', error);
    }

    // Move to next stage after delay
    setTimeout(() => {
      if (currentStage < stages.length - 1) {
        setCurrentStage(currentStage + 1);
        setFeedback(null);
      } else {
        // Game complete
        setGameComplete(true);
        axios.post('/api/games/progress', {
          userId: user._id,
          gameType: 'renewableEnergy',
          score: score + 10,
          completed: true
        }).then(() => {
          setTimeout(() => {
            navigate('/complete');
          }, 3000);
        });
      }
    }, 1500);

    setDraggedItem(null);
  };

  const handleWrongDrop = () => {
    setScore(prev => Math.max(0, prev - 2));
    setFeedback({ type: 'wrong' });
    
    setTimeout(() => {
      setFeedback(null);
    }, 2000);
  };

  return (
    <div className="renewable-energy-game">
      <div className="game-header">
        <h1>⚡ Renewable Energy Challenge</h1>
        <div className="score-display">Score: {score}</div>
        <div className="stage-indicator">Level: {currentStage + 1} / {stages.length}</div>
      </div>

      <div className="game-instructions">
        <p>Drag the renewable energy source to power the factory!</p>
        {showDropZones && (
          <button 
            className="hide-zones-btn"
            onClick={() => setShowDropZones(false)}
          >
            Hide Drop Zones
          </button>
        )}
      </div>

      <div className="game-stage-container">
        <div 
          className="stage-background"
          style={{ backgroundImage: `url(${currentStageData.background})` }}
        >
          <div className="stage-content">
            {!currentStageData.draggable.placed && (
              <div className="draggable-energy-item">
                <div
                  className="energy-item"
                  draggable
                  onDragStart={(e) => handleDragStart(e, currentStageData.draggable)}
                >
                  <img 
                    src={currentStageData.draggable.image} 
                    alt={currentStageData.draggable.name}
                  />
                  <span>{currentStageData.draggable.name}</span>
                </div>
              </div>
            )}

            <div 
              className={`drop-zone ${showDropZones ? 'visible' : 'hidden'}`}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              {showDropZones && (
                <div className="drop-zone-indicator">
                  Drop Here
                </div>
              )}
            </div>

            {currentStageData.draggable.placed && currentStage < stages.length - 1 && (
              <div className="next-stage-image">
                <img 
                  src={currentStageData.nextBackground} 
                  alt="Next stage"
                  className="fade-in"
                />
              </div>
            )}

            {currentStage === stages.length - 1 && currentStageData.draggable.placed && (
              <div className="final-image">
                <img 
                  src={currentStageData.nextBackground} 
                  alt="Final stage"
                  className="fade-in"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {feedback?.type === 'correct' && (
        <div className="feedback-message correct">
          <h2>✓ Correct! +10 points</h2>
        </div>
      )}

      {feedback?.type === 'wrong' && (
        <div className="feedback-message wrong">
          <h2>✗ Wrong! -2 points</h2>
        </div>
      )}

      {gameComplete && (
        <div className="game-complete-overlay">
          <div className="complete-message">
            <h2>🎉 Congratulations!</h2>
            <p>You won and learnt about the environment!</p>
            <div className="celebration">🌍✨🌱</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RenewableEnergyGame;

