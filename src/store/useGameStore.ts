import { create } from "zustand";
import { persist } from "zustand/middleware";

type GameHistory = {
  id: number;
  winner: string | null;
  isDraw: boolean;
  moves: (string | null)[];
};

type GameState = {
  squares: (string | null)[];
  xIsNext: boolean;
  isRunning: boolean;
  winner: string | null;
  isDraw: boolean;
  resetSignal: number;

  score: { X: number; O: number; draws: number };
  history: GameHistory[];

  move: (i: number) => void;
  reset: () => void;
  stop: () => void;
};

function calculateWinner(squares: (string | null)[]) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      console.log(squares[a]);
      console.log(squares[b]);
      console.log(squares[c]);
      return squares[a];
    }
  }
  return null;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      squares: Array(9).fill(null),
      xIsNext: true,
      isRunning: true,
      winner: null,
      isDraw: false,
      resetSignal: 0,

      score: { X: 0, O: 0, draws: 0 },
      history: [],

      move: (i) =>
        set((state) => {
          if (
            !state.isRunning ||
            state.squares[i] ||
            calculateWinner(state.squares)
          )
            return state;

          const newSquares = [...state.squares];
          newSquares[i] = state.xIsNext ? "X" : "O";

          const winner = calculateWinner(newSquares);
          const isDraw = !winner && newSquares.every((sq) => sq !== null);

          let newScore = { ...state.score };
          let newHistory = [...state.history];

          if (winner || isDraw) {
            if (winner === "X") newScore.X++;
            else if (winner === "O") newScore.O++;
            else if (isDraw) newScore.draws++;

            newHistory.push({
              id: Date.now(),
              winner,
              isDraw,
              moves: newSquares,
            });
          }

          return {
            squares: newSquares,
            xIsNext: !state.xIsNext,
            isRunning: !(winner || isDraw),
            winner,
            isDraw,
            score: newScore,
            history: newHistory,
          };
        }),

      reset: () =>
        set((state) => ({
          squares: Array(9).fill(null),
          xIsNext: true,
          isRunning: true,
          resetSignal: state.resetSignal + 1,
          winner: null,
          isDraw: false,
        })),

      stop: () => set({ isRunning: false }),
    }),
    {
      name: "game-storage",
    }
  )
);
