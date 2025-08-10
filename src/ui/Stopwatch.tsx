import { Box, Text } from "ink";

type StopwatchProps = {
  seconds: number;
}

export default function Stopwatch({ seconds }: StopwatchProps) {
  function calculateTime(totalSeconds: number): string {
    const hours = String(Math.floor(totalSeconds / 3600))
      .padStart(2, '0');
    const minutes = String(Math.floor((totalSeconds % 3600) / 60))
      .padStart(2, '0');
    const seconds = String(totalSeconds % 60)
      .padStart(2, '0');
    
    return `${hours}:${minutes}:${seconds}`;
  }
  
  return (
    <Box marginY={1}>
      <Text backgroundColor="green" color="black" bold>
        {calculateTime(seconds)}
      </Text>
    </Box>
  )
}