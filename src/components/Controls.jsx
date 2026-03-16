function Controls({ restartTest, isFinished }) {
  return (
    <div className="controls">
      <button className="restart-btn" onClick={restartTest}>
        🔄 Restart Test
      </button>

      {isFinished && (
        <p className="restart-note">Tip: Click Restart to try a new quote.</p>
      )}
    </div>
  )
}

export default Controls