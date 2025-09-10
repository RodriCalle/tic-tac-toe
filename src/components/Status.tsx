type StatusProps = {
  winner: string | null;
  xIsNext: boolean;
  isDraw: boolean;
};

export default function Status({ winner, xIsNext, isDraw }: StatusProps) {
  let message;

  if (winner) {
    message = `🎉 Ganador: ${winner}`;
  } else if (isDraw) {
    message = "🤝 ¡Empate!";
  } else {
    message = `Turno de: ${xIsNext ? "X" : "O"}`;
  }

  return <div className="text-xl font-semibold mb-4">{message}</div>;
}
