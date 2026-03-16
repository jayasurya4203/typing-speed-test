function Leaderboard({ leaderboard }) {
  return (
    <div className="leaderboard-card">
      <h2>🏅 Leaderboard</h2>

      {leaderboard.length === 0 ? (
        <p className="empty-board">No scores yet. Complete a test to save your result.</p>
      ) : (
        <ul className="leaderboard-list">
          {leaderboard.map((score, index) => (
            <li key={index} className="leaderboard-item">
              <span>#{index + 1}</span>
              <span>{score.wpm} WPM</span>
              <span>{score.accuracy}%</span>
              <span>{score.mistakes} mistakes</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Leaderboard