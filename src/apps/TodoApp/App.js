  import React, { useState } from "react";
  import {
    Container,
    TextField,
    Button,
    Card,
    CardContent,
    Typography,
    IconButton,
    Stack,
    Box
  } from "@mui/material";
  import EditIcon from "@mui/icons-material/Edit";
  import CheckCircleIcon from "@mui/icons-material/CheckCircle";
  import SaveIcon from "@mui/icons-material/Save";

  const App = () => {
    const [task, setTask] = useState("");
    const [inProgress, setInProgress] = useState([]);
    const [completed, setCompleted] = useState([]);
    const [editIndex, setEditIndex] = useState(null);
    const [editValue, setEditValue] = useState("");

    // Utility to get current time
    const getTimestamp = () =>
      new Date().toLocaleString([], {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });

    // Handle adding task
    const handleAddTask = () => {
      if (!task.trim()) return;

      setInProgress([
        ...inProgress,
        { text: task, timestamp: `Added: ${getTimestamp()}` }
      ]);
      setTask("");
    };

    // Handle inline edit start
    const handleEdit = (index) => {
      setEditIndex(index);
      setEditValue(inProgress[index].text);
    };

    // Handle save edit
    const handleSaveEdit = (index) => {
      const updatedTasks = [...inProgress];
      updatedTasks[index] = {
        text: editValue,
        timestamp: `Last updated: ${getTimestamp()}`
      };
      setInProgress(updatedTasks);
      setEditIndex(null);
      setEditValue("");
    };

    // Handle complete
    const handleComplete = (index) => {
      const completedTask = inProgress[index];
      setCompleted([...completed, completedTask]);
      setInProgress(inProgress.filter((_, i) => i !== index));
    };

    return (
      <Container maxWidth="sm" sx={{ mt: 5 }}>
        <Card sx={{ p: 2, mb: 3 }}>
          <Typography variant="h5" gutterBottom>
            To-Do List
          </Typography>
          <Stack direction="row" spacing={2}>
            <TextField
              label="Enter a task"
              variant="outlined"
              fullWidth
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleAddTask();
                }
              }}
            />  

            <Button variant="contained" onClick={handleAddTask}>
              Add
            </Button>
          </Stack>
        </Card>

        {/* In Progress Section */}
        <Card sx={{ p: 2, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            In Progress
          </Typography>
          {inProgress.length === 0 ? (
            <Typography color="text.secondary">No tasks yet</Typography>
          ) : (
            inProgress.map((t, index) => (
              <Card key={index} sx={{ mb: 1, p: 1, bgcolor: "#f5f5f5" }}>
                <CardContent
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    p: "8px !important"
                  }}
                >
                  <Box>
                    {editIndex === index ? (
                      <Stack direction="row" spacing={1} alignItems="center">
                        <TextField
                          size="small"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                        />
                        <IconButton
                          color="success"
                          onClick={() => handleSaveEdit(index)}
                        >
                          <SaveIcon />
                        </IconButton>
                      </Stack>
                    ) : (
                      <>
                        <Typography>{t.text}</Typography>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: "block" }}
                        >
                          {t.timestamp}
                        </Typography>
                      </>
                    )}
                  </Box>
                  {editIndex !== index && (
                    <Box>
                      <IconButton
                        color="primary"
                        onClick={() => handleEdit(index)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        color="success"
                        onClick={() => handleComplete(index)}
                      >
                        <CheckCircleIcon />
                      </IconButton>
                    </Box>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </Card>

        {/* Completed Section */}
        <Card sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Completed
          </Typography>
          {completed.length === 0 ? (
          <Typography color="text.secondary">No tasks completed</Typography>
          ) : (
          completed.map((t, index) => (
            <Card key={index} sx={{ mb: 1, p: 1, bgcolor: "#e0f7fa" }}>
              <CardContent
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  p: "8px !important"
                }}
              >
                {/* Left side → Task text + timestamp */}
                <Box>
                  <Typography>{t.text}</Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: "block" }}
            >
              {t.timestamp}
            </Typography>
          </Box>

          {/* Right side → Completed label */}
          <Typography
            variant="body2"
            color="success.main"
            sx={{ fontWeight: "bold" }}
          >
            Completed
          </Typography>
          </CardContent>
        </Card>
        ))
      )}
      </Card>
      </Container>
    );
  };

  export default App;
