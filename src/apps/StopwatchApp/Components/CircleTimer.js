import React from 'react';
import { Paper, Typography } from '@mui/material';

const CircleTimer = ({ time }) => {
  return (
    <Paper
      elevation={8}
      sx={{
        width: 300,
        height: 300,
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '30px auto',
        background: 'linear-gradient(145deg, #000000ff, #388e3c)',
        color: '#fff',
      }}
    >
      <Typography variant="h3" fontWeight="bold">
        {time}
      </Typography>
    </Paper>
  );
};

export default CircleTimer;
