import { useRef, useEffect, useCallback } from 'react';
import {
  GAME_WIDTH,
  GAME_HEIGHT,
  GROUND_Y,
  GRAVITY,
  JUMP_FORCE,
  RUN_SPEED,
  RAINBOW_SPAWN_INTERVAL,
  RAINBOW_WIDTH,
  RAINBOW_HEIGHT,
} from '../constants';
import { useGameLoop } from '../hooks/useGameLoop';
import './GameCanvas.css';

// Unicorn size and position
const UNICORN_X = 80;
const UNICORN_WIDTH = 50;
const UNICORN_HEIGHT = 50;

// Rainbow colors for the obstacles and tail
const RAINBOW_COLORS = ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#8F00FF'];

/**
 * Main game canvas - where the magic happens!
 * Press Space to jump over the rainbows!
 */
function GameCanvas({ gameOver, onGameOver, onScoreUpdate }) {
  const canvasRef = useRef(null);

  // Where the unicorn is (Y = 0 is top of screen)
  const unicornY = useRef(GROUND_Y - UNICORN_HEIGHT);
  // How fast the unicorn is moving up or down
  const unicornVelocity = useRef(0);
  // How far the world has scrolled - makes it look like the unicorn is running forward!
  const scrollOffset = useRef(0);
  // Rainbow obstacles: each has { worldX } - they scroll with the world
  const rainbows = useRef([]);
  const nextRainbowAt = useRef(400); // First rainbow appears after a bit
  const frameCount = useRef(0);

  // This runs 60 times per second - it updates the unicorn and draws everything
  const gameLoop = useCallback(() => {
    if (gameOver) return;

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

    // 3a. SCORE: Update based on distance run (throttled to every 10 frames)
    frameCount.current += 1;
    if (frameCount.current % 10 === 0) {
      onScoreUpdate?.(Math.floor(scrollOffset.current / 10));
    }

    // 3b. SPAWN: New rainbows
    if (scrollOffset.current >= nextRainbowAt.current) {
      rainbows.current.push({ worldX: scrollOffset.current + GAME_WIDTH });
      nextRainbowAt.current = scrollOffset.current + RAINBOW_SPAWN_INTERVAL * 0.5 + Math.random() * 200;
    }

    // 3c. REMOVE: Rainbows that scrolled off the left
    rainbows.current = rainbows.current.filter((r) => scrollOffset.current <= r.worldX + RAINBOW_WIDTH);

    // 3d. COLLISION: Check if unicorn hits a rainbow
    const unicornLeft = UNICORN_X;
    const unicornRight = UNICORN_X + UNICORN_WIDTH;
    const unicornTop = unicornY.current;
    const unicornBottom = unicornY.current + UNICORN_HEIGHT;

    for (const rainbow of rainbows.current) {
      const rainbowScreenX = rainbow.worldX - scrollOffset.current;
      const rainbowLeft = rainbowScreenX;
      const rainbowRight = rainbowScreenX + RAINBOW_WIDTH;
      const rainbowTop = GROUND_Y - RAINBOW_HEIGHT;
      const rainbowBottom = GROUND_Y;

      // Rectangle overlap (AABB collision)
      if (
        unicornLeft < rainbowRight &&
        unicornRight > rainbowLeft &&
        unicornTop < rainbowBottom &&
        unicornBottom > rainbowTop
      ) {
        const score = Math.floor(scrollOffset.current / 10);
        onGameOver?.(score);
        return;
      }
    }

    // 4. DRAW: Sky
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // 5. DRAW: Ground
    const groundHeight = GAME_HEIGHT - GROUND_Y;
    ctx.fillStyle = '#8B4513';
    ctx.fillRect(0, GROUND_Y, GAME_WIDTH, groundHeight);

    // 5a. DRAW: Rainbow obstacles (just the arches - curved lines, no fill!)
    for (const rainbow of rainbows.current) {
      const x = rainbow.worldX - scrollOffset.current;
      const centerX = x + RAINBOW_WIDTH / 2;
      const centerY = GROUND_Y; // Arc endpoints sit on the ground
      const outerRadius = 28;
      const stripeWidth = 3;

      for (let i = 0; i < RAINBOW_COLORS.length; i++) {
        const radius = outerRadius - i * stripeWidth;
        if (radius < 2) break;

        ctx.strokeStyle = RAINBOW_COLORS[i];
        ctx.lineWidth = stripeWidth;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, Math.PI, 0); // Arc from left to right
        ctx.stroke();
      }
    }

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

    // 6. DRAW: Unicorn
    const uy = unicornY.current;

    // Cute rainbow tail - same colors as ground rainbows, bigger and smooth
    const tailSwing = Math.sin(scrollOffset.current * 0.1) * 8;
    const tailBaseX = UNICORN_X;
    const tailBaseY = uy + 26;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 5;

    const strandCount = 6;
    for (let i = 0; i < strandCount; i++) {
      const spread = (i - strandCount / 2) * 5;
      const length = 32 + i * 3;
      const endX = tailBaseX - length + spread;
      const endY = tailBaseY + length * 0.35;
      // Control point midway for smooth, flowing curves
      const cpx = (tailBaseX + endX) / 2 + tailSwing;
      const cpy = (tailBaseY + endY) / 2 - 8;

      ctx.strokeStyle = RAINBOW_COLORS[i % RAINBOW_COLORS.length];
      ctx.beginPath();
      ctx.moveTo(tailBaseX, tailBaseY);
      ctx.quadraticCurveTo(cpx, cpy, endX, endY);
      ctx.stroke();
    }

    // Unicorn body
    ctx.fillStyle = '#FFB6C1';
    ctx.fillRect(UNICORN_X, uy, UNICORN_WIDTH, UNICORN_HEIGHT);

    // Horn on top of head (pointing up)
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.moveTo(UNICORN_X + UNICORN_WIDTH / 2, uy - 12);
    ctx.lineTo(UNICORN_X + UNICORN_WIDTH / 2 - 5, uy + 8);
    ctx.lineTo(UNICORN_X + UNICORN_WIDTH / 2 + 5, uy + 8);
    ctx.closePath();
    ctx.fill();

    // Cute face: eyes and smile
    ctx.fillStyle = '#333';
    ctx.beginPath();
    ctx.arc(UNICORN_X + 18, uy + 18, 4, 0, Math.PI * 2);
    ctx.arc(UNICORN_X + 32, uy + 18, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(UNICORN_X + 25, uy + 28, 8, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  }, [gameOver, onGameOver, onScoreUpdate]);

  useGameLoop(gameLoop, !gameOver);

  const doJump = useCallback(() => {
    const groundLevel = GROUND_Y - UNICORN_HEIGHT;
    if (unicornY.current >= groundLevel - 2) {
      unicornVelocity.current = JUMP_FORCE;
    }
  }, []);

  // Space key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        doJump();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [doJump]);

  // Tap or click anywhere = jump (not just on the canvas)
  useEffect(() => {
    const handlePointerDown = (e) => {
      if (gameOver) return; // Let "Try Again" button work
      e.preventDefault();
      doJump();
    };
    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [doJump, gameOver]);

  return (
    <div className="game-container">
      <canvas
        ref={canvasRef}
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        className="game-canvas"
        tabIndex={0}
        aria-label="Unicorn Run game - Tap or press Space to jump"
      />
    </div>
  );
}

export default GameCanvas;
