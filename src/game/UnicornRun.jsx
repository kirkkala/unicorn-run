import { useState, useCallback } from 'react';
import GameCanvas from './components/GameCanvas';
import ScoreDisplay from './components/ScoreDisplay';
import GameOver from './components/GameOver';
import './UnicornRun.css';

/**
 * Unicorn Run - Main game component
 * Similar to Google's offline dinosaur game
 *
 * Controls: Space = Jump over the rainbows!
 */
function UnicornRun() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [restartKey, setRestartKey] = useState(0);

  const handleGameOver = useCallback((finalScore) => {
    setScore(finalScore);
    setHighScore((prev) => Math.max(prev, finalScore));
    setGameOver(true);
  }, []);

  const handleScoreUpdate = useCallback((newScore) => {
    setScore(newScore);
    setHighScore((prev) => Math.max(prev, newScore));
  }, []);

  const handleRestart = () => {
    setScore(0);
    setGameOver(false);
    setRestartKey((k) => k + 1); // Reset the game (fresh obstacles, etc.)
  };

  return (
    <div className="unicorn-run">
      <header className="game-header">
        <h1>🦄 Unicorn Run</h1>
      </header>

      <main className="game-main">
        <div className="game-wrapper">
          <ScoreDisplay score={score} highScore={highScore} className="score-overlay" />
          <GameCanvas
            key={restartKey}
            gameOver={gameOver}
            onGameOver={handleGameOver}
            onScoreUpdate={handleScoreUpdate}
          />
          {gameOver && (
            <GameOver score={score} onRestart={handleRestart} />
          )}
        </div>
        <p className="controls-hint">Tap, click, or press <kbd>Space</kbd> to jump!</p>
        <div className="game-footer">
          <p>Made with ❤️ by Pihla and 🤖</p>
        </div>
      </main>
    </div>
  );
}

export default UnicornRun;
