function Stats({ timeLeft, wpm, accuracy, mistakes, progress, bestScore }) {
  return (
    <>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>⏳ Time</h3>
          <p>{timeLeft}s</p>
        </div>

        <div className="stat-card">
          <h3>⚡ WPM</h3>
          <p>{wpm}</p>
        </div>

        <div className="stat-card">
          <h3>🎯 Accuracy</h3>
          <p>{accuracy}%</p>
        </div>

        <div className="stat-card">
          <h3>❌ Mistakes</h3>
          <p>{mistakes}</p>
        </div>
      </div>

      <div className="progress-wrapper">
        <div className="progress-label">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="best-score-card">
        <h3>🏆 Best Score</h3>
        <p>{bestScore} WPM</p>
      </div>
    </>
  )
}

export default Stats