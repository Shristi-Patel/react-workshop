import React from 'react';
import { Button, Stack } from '@mui/material';

const Controls = ({ running, onStart, onStop, onLap, onReset }) => {
  return (
    <Stack direction="row" spacing={3} justifyContent="center" sx={{ mt: 3 }}>
      {running ? (
        <Button
          variant="contained"
          color="error"
          size="large"
          onClick={onStop}
        >
          Stop
        </Button>
      ) : (
        <Button
          variant="contained"
          size="large"
          onClick={onStart}
          sx={{ backgroundColor: '#2e7d32', '&:hover': { backgroundColor: '#1b5e20' } }}
        >
          Start
        </Button>
      )}

      <Button
        variant="contained"
        size="large"
        onClick={onLap}
        sx={{ backgroundColor: '#0288d1', '&:hover': { backgroundColor: '#01579b' } }}
      >
        Lap
      </Button>

      <Button
        variant="contained"
        size="large"
        onClick={onReset}
        sx={{ backgroundColor: '#fbc02d', color: '#000', '&:hover': { backgroundColor: '#f9a825' } }}
      >
        Reset
      </Button>
    </Stack>
  );
};

export default Controls;
