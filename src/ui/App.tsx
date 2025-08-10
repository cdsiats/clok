import { Box, Text } from "ink";
import { useEffect, useState } from "react";
import prompts from 'prompts';
import Timer from "./Timer.js";

export default function App() {
  const [task, setTask] = useState("");

  useEffect(() => {
    (async () => {
      const prompt = await prompts({
        type: 'text',
        name: "task",
        message: "Enter the description for the task/feature",
      });
      
      setTask(prompt.task || "");
      console.clear();
    })();
  }, []);

  if (!task) return;

  return <Timer task={task} />;
}