function TypingBox({
  quote,
  userInput,
  handleInputChange,
  isStarted,
  isFinished,
}) {
  const renderQuote = () => {
    return quote.split("").map((char, index) => {
      let className = ""

      if (index < userInput.length) {
        className = userInput[index] === char ? "correct-char" : "wrong-char"
      }

      return (
        <span key={index} className={className}>
          {char}
        </span>
      )
    })
  }

  return (
    <div className="typing-box">
      <div className="quote-display">{renderQuote()}</div>

      <textarea
        className="typing-input"
        placeholder="Start typing here..."
        value={userInput}
        onChange={handleInputChange}
        disabled={isFinished}
        autoFocus
      />

      {!isStarted && !isFinished && (
        <p className="typing-hint">Start typing to begin the test...</p>
      )}
    </div>
  )
}

export default TypingBox