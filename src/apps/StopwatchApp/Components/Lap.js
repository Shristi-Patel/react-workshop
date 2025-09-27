import React from 'react';
import { List, ListItem, ListItemText, Typography, Paper } from '@mui/material';

const LapList = ({ laps }) => {
  if (laps.length === 0) return null;

  // Convert "HH:MM:SS:MS" back to milliseconds for comparison
  const parseTime = (t) => {
    const [hh, mm, ss, ms] = t.split(':').map(Number);
    return hh * 3600000 + mm * 60000 + ss * 1000 + ms * 10;
  };

  const lapValues = laps.map(parseTime);
  const minLap = Math.min(...lapValues);
  const maxLap = Math.max(...lapValues);

  return (
    <Paper elevation={4} sx={{ mt: 4, p: 2, width: 400, mx: 'auto' }}>
      <Typography variant="h6" gutterBottom>
        Laps
      </Typography>
      <List>
        {laps.map((lap, idx) => {
          const value = lapValues[idx];
          let bgColor, label = "";

          if (value === minLap) {
            bgColor = '#a4b4f3ff'; // light green
            label = " (Fastest)";
          } else if (value === maxLap) {
            bgColor = '#ffcdd2'; // light red
            label = " (Slowest)";
          } else {
            bgColor = idx % 2 === 0 ? '#c7c3a9ff' : '#a3dae1ff'; // alternating
          }

          return (
            <ListItem
              key={idx}
              divider
              sx={{
                bgcolor: bgColor,
                borderRadius: 1,
                mb: 1,
              }}
            >
              <ListItemText
                primary={`Lap ${idx + 1}${label}`}
                secondary={lap}
                primaryTypographyProps={{ fontWeight: 'bold' }}
              />
            </ListItem>
          );
        })}
      </List>
    </Paper>
  );
};

export default LapList;
