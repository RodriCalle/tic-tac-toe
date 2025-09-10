import { useEffect, useState } from "react";

type TimerProps = {
  isRunning: boolean;
  resetSignal?: number;
};

export default function Timer({ isRunning, resetSignal }: TimerProps) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let id: number | null = null;

    if (isRunning) {
      id = setInterval(() => setSeconds((s) => s + 1), 1000);
    }

    return () => {
      if (id) clearInterval(id);
    };
  }, [isRunning]);

  useEffect(() => {
    setSeconds(0);
  }, [resetSignal]);


  function formatTime(totalSeconds: number) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }

  return (
    <div className="text-lg font-medium mt-2">
      ⏱ Tiempo: {formatTime(seconds)}
    </div>
  );
}
