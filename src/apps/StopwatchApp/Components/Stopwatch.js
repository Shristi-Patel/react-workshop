import React, { useState, useEffect, useRef } from 'react';
import CircleTimer from './CircleTimer';
import Controls from './Controls';
import LapList from './Lap';
import { Box } from '@mui/material';

const Stopwatch = () => {
  const [time, setTime] = useState(0); // time in ms
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  const timerRef = useRef(null);

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => {
        setTime(prev => prev + 10); // update every 10 ms
      }, 10);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [running]);

  const handleStart = () => setRunning(true);
  const handleStop = () => setRunning(false);
  const handleReset = () => {
    setRunning(false);
    setTime(0);
    setLaps([]);
  };
  const handleLap = () => setLaps(prev => [...prev, time]);

  const formatTime = (ms) => {
    const hrs = Math.floor(ms / 3600000);
    const mins = Math.floor((ms % 3600000) / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    const millis = Math.floor((ms % 1000) / 10); // two-digit
    return `${String(hrs).padStart(2,'0')}:${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}:${String(millis).padStart(2,'0')}`;
  };

  return (
    <Box textAlign="center">
      <CircleTimer time={formatTime(time)} />
      <Controls
        running={running}
        onStart={handleStart}
        onStop={handleStop}
        onLap={handleLap}
        onReset={handleReset}
      />
      <LapList laps={laps.map(formatTime)} />
    </Box>
  );
};

export default Stopwatch;
