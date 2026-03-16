import { useEffect, useMemo, useState } from "react"
import Header from "./components/Header"
import Stats from "./components/Stats"
import TypingBox from "./components/TypingBox"
import Controls from "./components/Controls"
import Settings from "./components/Settings"
import Leaderboard from "./components/Leaderboard"
import quotes from "./data/quotes"

function App() {
  const [selectedTime, setSelectedTime] = useState(60)
  const [timeLeft, setTimeLeft] = useState(60)
  const [quote, setQuote] = useState("")
  const [userInput, setUserInput] = useState("")
  const [isStarted, setIsStarted] = useState(false)
  const [isFinished, setIsFinished] = useState(false)
  const [mistakes, setMistakes] = useState(0)
  const [darkMode, setDarkMode] = useState(true)
  const [leaderboard, setLeaderboard] = useState([])
  const [hasSavedScore, setHasSavedScore] = useState(false)

  useEffect(() => {
    const savedLeaderboard =
      JSON.parse(localStorage.getItem("typingLeaderboard")) || []
    setLeaderboard(savedLeaderboard)

    const savedTheme = localStorage.getItem("typingTheme")
    if (savedTheme !== null) {
      setDarkMode(savedTheme === "dark")
    }

    loadNewQuote()
  }, [])

  useEffect(() => {
    setTimeLeft(selectedTime)
  }, [selectedTime])

  useEffect(() => {
    localStorage.setItem("typingTheme", darkMode ? "dark" : "light")
  }, [darkMode])

  useEffect(() => {
    let timer

    if (isStarted && timeLeft > 0 && !isFinished) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0 && !isFinished) {
      finishTest()
    }

    return () => clearInterval(timer)
  }, [isStarted, timeLeft, isFinished])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "r") {
        e.preventDefault()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const loadNewQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length)
    setQuote(quotes[randomIndex])
  }

  const calculateCorrectChars = () => {
    let correct = 0
    for (let i = 0; i < userInput.length; i++) {
      if (userInput[i] === quote[i]) {
        correct++
      }
    }
    return correct
  }

  const correctChars = useMemo(() => calculateCorrectChars(), [userInput, quote])

  const elapsedTime = selectedTime - timeLeft
  const minutes = elapsedTime > 0 ? elapsedTime / 60 : 1 / 60

  const wpm = Math.max(0, Math.round(correctChars / 5 / minutes))
  const accuracy =
    userInput.length > 0
      ? Math.round((correctChars / userInput.length) * 100)
      : 100

  const progress =
    quote.length > 0 ? Math.min(100, Math.round((userInput.length / quote.length) * 100)) : 0

  const bestScore =
    leaderboard.length > 0
      ? Math.max(...leaderboard.map((item) => item.wpm))
      : 0

  const handleInputChange = (e) => {
    const value = e.target.value

    if (isFinished) return

    if (!isStarted && value.length > 0) {
      setIsStarted(true)
    }

    let errorCount = 0
    for (let i = 0; i < value.length; i++) {
      if (value[i] !== quote[i]) {
        errorCount++
      }
    }

    setUserInput(value)
    setMistakes(errorCount)

    if (value.length >= quote.length) {
      finishTest()
    }
  }

  const finishTest = () => {
    setIsFinished(true)
    setIsStarted(false)

    if (!hasSavedScore) {
      const newScore = {
        wpm,
        accuracy,
        mistakes,
        date: new Date().toLocaleString(),
      }

      const updatedLeaderboard = [...leaderboard, newScore]
        .sort((a, b) => b.wpm - a.wpm)
        .slice(0, 5)

      setLeaderboard(updatedLeaderboard)
      localStorage.setItem("typingLeaderboard", JSON.stringify(updatedLeaderboard))
      setHasSavedScore(true)
    }
  }

  const restartTest = () => {
    setTimeLeft(selectedTime)
    setUserInput("")
    setIsStarted(false)
    setIsFinished(false)
    setMistakes(0)
    setHasSavedScore(false)
    loadNewQuote()
  }

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev)
  }

  return (
    <div className={darkMode ? "app dark-theme" : "app light-theme"}>
      <div className="container">
        <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

        <Settings
          selectedTime={selectedTime}
          setSelectedTime={setSelectedTime}
          isStarted={isStarted}
        />

        <Stats
          timeLeft={timeLeft}
          wpm={wpm}
          accuracy={accuracy}
          mistakes={mistakes}
          progress={progress}
          bestScore={bestScore}
        />

        <TypingBox
          quote={quote}
          userInput={userInput}
          handleInputChange={handleInputChange}
          isStarted={isStarted}
          isFinished={isFinished}
        />

        <Controls restartTest={restartTest} isFinished={isFinished} />

        {isFinished && (
          <div className="result-card">
            <h2>✅ Test Completed!</h2>
            <p><strong>WPM:</strong> {wpm}</p>
            <p><strong>Accuracy:</strong> {accuracy}%</p>
            <p><strong>Mistakes:</strong> {mistakes}</p>
          </div>
        )}

        <Leaderboard leaderboard={leaderboard} />
      </div>
    </div>
  )
}

export default App