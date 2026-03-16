function Settings({ selectedTime, setSelectedTime, isStarted }) {
  return (
    <div className="settings-card">
      <h3>⚙️ Settings</h3>

      <div className="time-options">
        <button
          className={selectedTime === 30 ? "time-btn active-time" : "time-btn"}
          onClick={() => setSelectedTime(30)}
          disabled={isStarted}
        >
          30s
        </button>

        <button
          className={selectedTime === 60 ? "time-btn active-time" : "time-btn"}
          onClick={() => setSelectedTime(60)}
          disabled={isStarted}
        >
          60s
        </button>

        <button
          className={selectedTime === 120 ? "time-btn active-time" : "time-btn"}
          onClick={() => setSelectedTime(120)}
          disabled={isStarted}
        >
          120s
        </button>
      </div>

      <p className="settings-note">
        {isStarted
          ? "Time cannot be changed while test is running."
          : "Choose your test duration before starting."}
      </p>
    </div>
  )
}

export default Settings