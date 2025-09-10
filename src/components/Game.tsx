import Board from "./Board";
import Status from "./Status";
import Controls from "./Controls";
import Timer from "./Timer";
import { useGameStore } from "../store/useGameStore";
import Summary from "./Summary";
import History from "./History";

export default function Game() {
  const {
    squares,
    xIsNext,
    isRunning,
    resetSignal,
    move,
    reset,
    winner,
    isDraw,
  } = useGameStore();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/20 backdrop-blur-lg rounded-2xl p-8 shadow-xl w-[90%] max-w-4xl">
        <div className="flex flex-col items-center">
          <h1 className="text-3xl font-bold text-white mb-4">Michi</h1>

          <Status winner={winner} xIsNext={xIsNext} isDraw={isDraw} />
          <Timer
            isRunning={!winner && !isDraw && isRunning}
            resetSignal={resetSignal}
          />

          <Board squares={squares} onSquareClick={move} />
          <Controls onReset={reset} />
        </div>

        <div className="flex flex-col text-white">
          <h2 className="text-2xl font-bold mb-4">Estadísticas</h2>
          <Summary></Summary>
          <History></History>
        </div>
      </div>
    </div>
  );
}
