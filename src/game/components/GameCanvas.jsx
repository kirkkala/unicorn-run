import { useRef, useEffect } from 'react';
import { GAME_WIDTH, GAME_HEIGHT } from '../constants';
import './GameCanvas.css';

/**
 * Main game canvas - where the magic happens!
 * The dinosaur game uses a canvas to draw everything.
 */
function GameCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // TODO: Game loop will go here
    // For now, draw a simple background
    ctx.fillStyle = '#87CEEB'; // Sky blue
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    ctx.fillStyle = '#8B4513'; // Ground brown
    ctx.fillRect(0, 250, GAME_WIDTH, 50);

    ctx.font = '24px sans-serif';
    ctx.fillStyle = '#333';
    ctx.fillText('Unicorn Run - Press Space to start!', 200, 150);
  }, []);

  return (
    <div className="game-container">
      <canvas
        ref={canvasRef}
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        className="game-canvas"
        tabIndex={0}
        aria-label="Unicorn Run game canvas"
      />
    </div>
  );
}

export default GameCanvas;
