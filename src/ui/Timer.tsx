import { Box, Text, useInput } from "ink";
import { useEffect, useState } from "react";
import Stopwatch from "./Stopwatch.js";

type TimerProps = {
  task: string;
}

export default function Timer({ task }: TimerProps) {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useInput((input, key) => {
    if (input === 'p') {
      setIsRunning(false);
    }

    if (input === 'r') {
      setIsRunning(true);
    }

    if (input === 's') {
      //TODO: stop the timer, save elapsed time, then display
      // the commit message.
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
      padding={1}
      borderStyle="round"
      borderColor="cyan"
	  >
      <Text color="yellow" bold>
        📌 Task:
      </Text>
      <Text color="white" bold>
        {task}
      </Text>

      <Stopwatch seconds={seconds} />

		<Text dimColor italic>
			Press <Text color="red">S</Text> to stop,{" "}
			<Text color="green">R</Text> to resume,{" "}
			<Text color="yellow">P</Text> to pause
		</Text>
	</Box>
  )
}