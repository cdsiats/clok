import { Box, Text, useInput } from "ink";
import { useEffect, useState } from "react";

type TimerProps = {
  task: string;
}

export default function Timer({ task }: TimerProps) {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  function calculateTime(totalSeconds: number): string {
    const hours = String(Math.floor(totalSeconds / 3600))
      .padStart(2, '0');
    const minutes = String(Math.floor((totalSeconds % 3600) / 60))
      .padStart(2, '0');
    const seconds = String(totalSeconds % 60)
      .padStart(2, '0');
    
    return `${hours}:${minutes}:${seconds}`;
  }

  useInput((input, key) => {
    if (input === 'p') {
      setIsRunning(false);
    }

    if (input === 'r') {
      setIsRunning(true);
    }
  });

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);
  
  return (
    <Box
      alignItems="center"
      justifyContent="space-around" 
      flexDirection="column"
    >
      <Text>Task: {task}</Text>
      <Text>{calculateTime(seconds)}</Text>
      <Text>[S]top [R]esume [P]ause</Text>
    </Box>
  )
}