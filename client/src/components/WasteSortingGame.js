import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './WasteSortingGame.css';

const WasteSortingGame = ({ user, setUser, onComplete }) => {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [draggedItem, setDraggedItem] = useState(null);
  const [items, setItems] = useState([
    { id: 'banana', name: 'Banana Peel', type: 'green', image: '/assests/3-removebg-preview.png', placed: false },
    { id: 'can', name: 'Coke Can', type: 'black', image: '/assests/4-removebg-preview.png', placed: false },
    { id: 'syringe', name: 'Needles & Syringe', type: 'red', image: '/assests/2-removebg-preview.png', placed: false },
    { id: 'acid', name: 'Hazardous Acid Container', type: 'red', image: '/assests/5-removebg-preview.png', placed: false },
    { id: 'battery', name: 'Battery', type: 'battery', image: '/assests/Untitled-removebg-preview.png', placed: false }
  ]);
  const [feedback, setFeedback] = useState(null);
  const [showFrown, setShowFrown] = useState({ green: false, red: false, black: false });
  const [gameComplete, setGameComplete] = useState(false);
  const binRefs = {
    green: useRef(null),
    red: useRef(null),
    black: useRef(null)
  };

  // Correct bin assignments
  const correctBins = {
    banana: 'green',
    can: 'black',
    syringe: 'red',
    acid: 'red',
    battery: 'red' // Battery goes in red bin (hazardous waste)
  };

  // Check for game completion
  useEffect(() => {
    const allPlaced = items.length > 0 && items.every(i => i.placed);
    
    if (allPlaced && !gameComplete) {
      // Mark game complete
      setTimeout(() => {
        setGameComplete(true);
        
        // Save final progress and navigate
        axios.post('/api/games/progress', {
          userId: user._id,
          gameType: 'wasteSorting',
          score: score,
          completed: true
        }).then(() => {
          setTimeout(() => {
            navigate('/game/renewable-energy');
          }, 2000);
        });
      }, 1000);
    }
  }, [items, gameComplete, score, user._id, navigate]);

  const handleDragStart = (e, item) => {
    if (item.placed) return;
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', e.target);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e, binType) => {
    e.preventDefault();
    if (!draggedItem) return;

    const item = items.find(i => i.id === draggedItem.id);
    if (!item || item.placed) return;

    const isCorrect = correctBins[item.id] === binType;

    if (isCorrect) {
      // Correct drop
      const newScore = score + 10;
      setScore(newScore);
      setFeedback({ type: 'correct', bin: binType });

      // Update item as placed
      setItems(prev => prev.map(i => 
        i.id === item.id ? { ...i, placed: true } : i
      ));

      // Save progress
      try {
        await axios.post('/api/games/progress', {
          userId: user._id,
          gameType: 'wasteSorting',
          score: newScore,
          completed: false
        });
      } catch (error) {
        console.error('Error saving progress:', error);
      }
    } else {
      // Wrong drop
      setScore(prev => Math.max(0, prev - 2));
      setFeedback({ type: 'wrong', bin: binType });
      setShowFrown(prev => ({ ...prev, [binType]: true }));
      
      // Shake animation
      if (binRefs[binType].current) {
        binRefs[binType].current.classList.add('shake');
        setTimeout(() => {
          binRefs[binType].current?.classList.remove('shake');
        }, 500);
      }

      // Hide feedback after 2 seconds
      setTimeout(() => {
        setFeedback(null);
        setShowFrown(prev => ({ ...prev, [binType]: false }));
      }, 2000);
    }

    setDraggedItem(null);
  };

  const getBinImage = (binType) => {
    if (showFrown[binType]) {
      if (binType === 'green') return '/assests/7-removebg-preview.png';
      if (binType === 'red') return '/assests/6-removebg-preview.png';
      if (binType === 'black') return '/assests/8-removebg-preview.png';
    }
    // Normal state images
    if (binType === 'green') return '/assests/90-removebg-preview.png';
    if (binType === 'red') return '/assests/67-removebg-preview.png';
    if (binType === 'black') return '/assests/89-removebg-preview.png';
    return '/assests/80.jpg';
  };

  return (
    <div className="waste-sorting-game">
      <div className="game-header">
        <h1>🗑️ Waste Sorting Challenge</h1>
        <div className="score-display">Score: {score}</div>
      </div>

      <div className="game-instructions">
        <p>Drag each waste item into the correct bin!</p>
        <p className="hint">Green = Wet/Biodegradable | Red = Hazardous/Biomedical | Black = Dry/Non-biodegradable</p>
      </div>

      <div className="game-container">
        <div className="items-container">
          <h3>Drag these items:</h3>
          <div className="draggable-items">
            {items.map(item => (
              <div
                key={item.id}
                className={`draggable-item ${item.placed ? 'placed' : ''}`}
                draggable={!item.placed}
                onDragStart={(e) => handleDragStart(e, item)}
              >
                <img 
                  src={item.image} 
                  alt={item.name}
                  style={{ display: item.placed ? 'none' : 'block' }}
                />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bins-container">
          <div 
            className="bin-wrapper"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'green')}
          >
            <div className="bin-label">Green Bin</div>
            <div 
              ref={binRefs.green}
              className="bin green-bin"
            >
              <img src={getBinImage('green')} alt="Green bin" />
              {feedback?.type === 'wrong' && feedback.bin === 'green' && (
                <img src="/assests/9-removebg-preview.png" alt="No" className="no-symbol" />
              )}
            </div>
          </div>

          <div 
            className="bin-wrapper"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'red')}
          >
            <div className="bin-label">Red Bin</div>
            <div 
              ref={binRefs.red}
              className="bin red-bin"
            >
              <img src={getBinImage('red')} alt="Red bin" />
              {feedback?.type === 'wrong' && feedback.bin === 'red' && (
                <img src="/assests/9-removebg-preview.png" alt="No" className="no-symbol" />
              )}
            </div>
          </div>

          <div 
            className="bin-wrapper"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'black')}
          >
            <div className="bin-label">Black Bin</div>
            <div 
              ref={binRefs.black}
              className="bin black-bin"
            >
              <img src={getBinImage('black')} alt="Black bin" />
              {feedback?.type === 'wrong' && feedback.bin === 'black' && (
                <img src="/assests/9-removebg-preview.png" alt="No" className="no-symbol" />
              )}
            </div>
          </div>
        </div>
      </div>

      {feedback?.type === 'correct' && (
        <div className="feedback-message correct">
          <h2>Good job! +10 points</h2>
        </div>
      )}

      {gameComplete && (
        <div className="game-complete-overlay">
          <div className="complete-message">
            <h2>🎉 Game Complete!</h2>
            <p>All items sorted correctly!</p>
            <p>Moving to next game...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WasteSortingGame;

