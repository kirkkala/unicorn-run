import { useRef, useEffect, useCallback } from 'react';

/**
 * Custom hook for the game loop
 * Uses requestAnimationFrame for smooth 60fps updates
 *
 * TODO: Implement - this is the heart of the game!
 * The dinosaur game runs a loop that:
 * 1. Updates positions (unicorn, obstacles)
 * 2. Checks collisions
 * 3. Draws everything to the canvas
 */
export function useGameLoop(callback, isRunning) {
  const requestRef = useRef();
  const previousTimeRef = useRef();

  const animate = useCallback(
    (timestamp) => {
      if (previousTimeRef.current !== undefined) {
        const deltaTime = timestamp - previousTimeRef.current;
        callback(deltaTime);
      }
      previousTimeRef.current = timestamp;
      requestRef.current = requestAnimationFrame(animate);
    },
    [callback]
  );

  useEffect(() => {
    if (isRunning) {
      requestRef.current = requestAnimationFrame(animate);
    }
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [isRunning, animate]);
}
