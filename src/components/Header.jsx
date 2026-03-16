function Header({ darkMode, toggleDarkMode }) {
  return (
    <header className="header">
      <div>
        <h1 className="title">⌨️ Typing Speed Test Pro V2</h1>
        <p className="subtitle">
          Improve your typing speed, accuracy, and consistency.
        </p>
      </div>

      <button className="theme-btn" onClick={toggleDarkMode}>
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>
    </header>
  )
}

export default Header