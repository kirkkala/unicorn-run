import { useState } from 'react';
import GameCanvas from './components/GameCanvas';
import ScoreDisplay from './components/ScoreDisplay';
import GameOver from './components/GameOver';
import './UnicornRun.css';

/**
 * Unicorn Run - Main game component
 * Similar to Google's offline dinosaur game
 *
 * Controls: Space = Jump
 */
function UnicornRun() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const handleRestart = () => {
    setScore(0);
    setGameOver(false);
  };

  return (
    <div className="unicorn-run">
      <header className="game-header">
        <h1>🦄 Unicorn Run</h1>
        <ScoreDisplay score={score} highScore={highScore} />
      </header>

      <main className="game-main">
        <div className="game-wrapper">
          <GameCanvas />
          {gameOver && (
            <GameOver score={score} onRestart={handleRestart} />
          )}
        </div>
        <p className="controls-hint">Press <kbd>Space</kbd> to jump</p>
      </main>
    </div>
  );
}

export default UnicornRun;
