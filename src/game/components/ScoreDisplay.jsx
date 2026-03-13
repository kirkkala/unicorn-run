/**
 * Shows the player's score
 * In the dinosaur game, score increases over time
 */
function ScoreDisplay({ score = 0, highScore = 0, className = '' }) {
  return (
    <div className={`score-display ${className}`.trim()}>
      <span className="score">Score: {score}</span>
      <span className="high-score">Best: {highScore}</span>
    </div>
  );
}

export default ScoreDisplay;
