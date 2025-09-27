import React from 'react';
import Stopwatch from './Components/Stopwatch';
import { Box, Typography } from '@mui/material';

const App = () => {
  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        bgcolor: '#ffffffff',
      }}
    >
      <Typography variant="h3" fontWeight="bold" gutterBottom>
        Stopwatch
      </Typography>
      <Stopwatch />
    </Box>
  );
};

export default App;
