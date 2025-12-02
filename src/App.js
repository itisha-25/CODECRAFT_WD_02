import React, { useState, useRef } from 'react';
import './App.css';

function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);

  const formatTime = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);
    
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
  };

  const startStopwatch = () => {
    if (!isRunning) {
      setIsRunning(true);
      const startTime = Date.now() - time;
      
      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTime);
      }, 10);
    }
  };

  const pauseStopwatch = () => {
    if (isRunning) {
      setIsRunning(false);
      clearInterval(intervalRef.current);
    }
  };

  const resetStopwatch = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
    setTime(0);
    setLaps([]);
  };

  const recordLap = () => {
    if (isRunning) {
      setLaps([...laps, time]);
    }
  };

  return (
    <div className="App">
      <div className="stopwatch-container">
        <h1>Stopwatch</h1>
        
        <div className="time-display">
          {formatTime(time)}
        </div>

        <div className="controls">
          {!isRunning ? (
            <button className="btn btn-start" onClick={startStopwatch}>
              Start
            </button>
          ) : (
            <button className="btn btn-pause" onClick={pauseStopwatch}>
              Pause
            </button>
          )}
          
          <button className="btn btn-lap" onClick={recordLap} disabled={!isRunning}>
            Lap
          </button>
          
          <button className="btn btn-reset" onClick={resetStopwatch}>
            Reset
          </button>
        </div>

        {laps.length > 0 && (
          <div className="laps-container">
            <h2>Lap Times</h2>
            <ul className="laps-list">
              {laps.map((lapTime, index) => (
                <li key={index} className="lap-item">
                  <span className="lap-number">Lap {index + 1}</span>
                  <span className="lap-time">{formatTime(lapTime)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
