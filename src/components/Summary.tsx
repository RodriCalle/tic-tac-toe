import { useGameStore } from "../store/useGameStore";

export default function Summary() {
  const { score } = useGameStore();

  return (
    <div className="flex justify-around mb-4 font-semibold bg-white/10 rounded-lg p-3 text-white">
      <span>❌: {score.X}</span>
      <span>🤝: {score.draws}</span>
      <span>⭕: {score.O}</span>
    </div>
  );
}
