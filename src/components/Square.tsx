type SquareProps = {
  value: string | null;
  onClick: () => void;
};

export default function Square({ value, onClick }: SquareProps) {

  const hoverClass =
    value === "X"
      ? "hover:bg-red-200"
      : value === "O"
      ? "hover:bg-green-200"
      : "hover:bg-gray-200";

  return (
    <button
      onClick={onClick}
      className={`w-20 h-20 flex items-center justify-center text-3xl font-bold rounded-xl border 
      ${hoverClass} transition-colors duration-300 ease-in-out`}
    >
      {value}
    </button>
  );
}