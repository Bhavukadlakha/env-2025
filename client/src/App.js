import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Registration from './components/Registration';
import WasteSortingGame from './components/WasteSortingGame';
import RenewableEnergyGame from './components/RenewableEnergyGame';
import GameComplete from './components/GameComplete';
import './App.css';

function App() {
  const [user, setUser] = useState(() => {
    // Load user from localStorage on initial load
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [currentGame, setCurrentGame] = useState(null);

  // Update localStorage whenever user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route 
            path="/" 
            element={
              user ? (
                <Navigate to="/game/waste-sorting" replace />
              ) : (
                <Registration setUser={setUser} />
              )
            } 
          />
          <Route 
            path="/game/waste-sorting" 
            element={
              user ? (
                <WasteSortingGame 
                  user={user} 
                  setUser={setUser}
                  onComplete={() => setCurrentGame('wasteSorting')}
                />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
          <Route 
            path="/game/renewable-energy" 
            element={
              user ? (
                <RenewableEnergyGame 
                  user={user} 
                  setUser={setUser}
                  onComplete={() => setCurrentGame('renewableEnergy')}
                />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
          <Route 
            path="/complete" 
            element={
              <GameComplete 
                user={user} 
                currentGame={currentGame}
                onReset={() => {
                  setUser(null);
                  setCurrentGame(null);
                }}
              />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

