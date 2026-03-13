import { useRef, useEffect, useCallback } from 'react';
import { GAME_WIDTH, GAME_HEIGHT, GROUND_Y, GRAVITY, JUMP_FORCE, RUN_SPEED } from '../constants';
import { useGameLoop } from '../hooks/useGameLoop';
import './GameCanvas.css';

// Unicorn size and position
const UNICORN_X = 80;
const UNICORN_WIDTH = 50;
const UNICORN_HEIGHT = 50;

/**
 * Main game canvas - where the magic happens!
 * Press Space to make the unicorn jump!
 */
function GameCanvas() {
  const canvasRef = useRef(null);

  // Where the unicorn is (Y = 0 is top of screen)
  const unicornY = useRef(GROUND_Y - UNICORN_HEIGHT);
  // How fast the unicorn is moving up or down
  const unicornVelocity = useRef(0);
  // How far the world has scrolled - makes it look like the unicorn is running forward!
  const scrollOffset = useRef(0);

  // This runs 60 times per second - it updates the unicorn and draws everything
  const gameLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. UPDATE: Apply gravity (pulls unicorn down)
    unicornVelocity.current += GRAVITY;
    unicornY.current += unicornVelocity.current;

    // 2. LANDING: Stop when unicorn hits the ground
    const groundLevel = GROUND_Y - UNICORN_HEIGHT;
    if (unicornY.current >= groundLevel) {
      unicornY.current = groundLevel;
      unicornVelocity.current = 0;
    }

    // 3. UPDATE: Scroll the world (unicorn runs forward!)
    scrollOffset.current += RUN_SPEED;

    // 4. DRAW: Sky
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // 5. DRAW: Ground
    const groundHeight = GAME_HEIGHT - GROUND_Y;
    ctx.fillStyle = '#8B4513';
    ctx.fillRect(0, GROUND_Y, GAME_WIDTH, groundHeight);

    // 5b. DRAW: Scrolling clouds (shows the unicorn is running!)
    const cloudSpacing = 250;
    const cloudWidth = 100;
    const cloudPeriod = GAME_WIDTH + cloudSpacing;
    const cloudScroll = scrollOffset.current * 0.4;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    for (let i = 0; i < 6; i++) {
      // Fix modulo for negative numbers so clouds wrap smoothly
      let cloudX = (i * cloudSpacing - cloudScroll) % cloudPeriod;
      if (cloudX < 0) cloudX += cloudPeriod;
      cloudX -= cloudWidth / 2; // Center the cloud
      const cloudY = 50 + (i % 3) * 40;
      ctx.beginPath();
      ctx.arc(cloudX, cloudY, 20, 0, Math.PI * 2);
      ctx.arc(cloudX + 25, cloudY - 5, 28, 0, Math.PI * 2);
      ctx.arc(cloudX + 55, cloudY, 22, 0, Math.PI * 2);
      ctx.fill();
    }

    // 6. DRAW: Unicorn (pink rectangle for now - you can make it fancier later!)
    ctx.fillStyle = '#FFB6C1';
    ctx.fillRect(UNICORN_X, unicornY.current, UNICORN_WIDTH, UNICORN_HEIGHT);

    // Little horn on top
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.moveTo(UNICORN_X + UNICORN_WIDTH / 2, unicornY.current);
    ctx.lineTo(UNICORN_X + UNICORN_WIDTH / 2 - 8, unicornY.current + 15);
    ctx.lineTo(UNICORN_X + UNICORN_WIDTH / 2 + 8, unicornY.current + 15);
    ctx.closePath();
    ctx.fill();
  }, []);

  useGameLoop(gameLoop, true);

  // Listen for Space key - when pressed, make the unicorn jump!
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        // Only jump when standing on the ground
        const groundLevel = GROUND_Y - UNICORN_HEIGHT;
        if (unicornY.current >= groundLevel - 2) {
          unicornVelocity.current = JUMP_FORCE;
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="game-container">
      <canvas
        ref={canvasRef}
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        className="game-canvas"
        tabIndex={0}
        aria-label="Unicorn Run game - Press Space to jump"
      />
    </div>
  );
}

export default GameCanvas;
