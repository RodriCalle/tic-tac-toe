import { useGameStore } from "../store/useGameStore";

export default function History() {
  const { history } = useGameStore();

  return (
    <div className="flex-1 bg-white/10 rounded-lg p-3 text-sm max-h-64 overflow-y-auto text-white">
      <h3 className="font-bold mb-2">Historial de partidas</h3>
      {history.length === 0 ? (
        <p>No hay partidas aún</p>
      ) : (
        <ul className="space-y-1">
          {[...history].reverse().map((game, index) => (
            <li
              key={game.id}
              className={`rounded px-2 py-1 flex justify-between transition-all duration-300 
                ${
                  index === 0
                    ? "bg-yellow-400/80 text-black font-bold animate-pulse"
                    : "bg-white/20"
                }`}
            >
              <span>
                {game.isDraw ? "🤝 Empate" : `🎉 Ganador: ${game.winner}`}
              </span>
              <span className="text-xs opacity-70">
                {new Date(game.id).toLocaleTimeString()}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
