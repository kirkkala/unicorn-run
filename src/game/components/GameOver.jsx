/**
 * Shown when the unicorn hits an obstacle
 * Lets the player try again
 */
function GameOver({ score, onRestart }) {
  return (
    <div className="game-over-overlay">
      <div className="game-over-box">
        <h2>Game Over!</h2>
        <p>Score: {score}</p>
        <button className="restart-button" onClick={onRestart}>
          Try Again
        </button>
      </div>
    </div>
  );
}

export default GameOver;
