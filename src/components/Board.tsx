import Square from "./Square";

type BoardProps = {
  squares: (string | null)[];
  onSquareClick: (i: number) => void;
};

export default function Board({ squares, onSquareClick }: BoardProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {squares.map((value, i) => (
        <Square key={i} value={value} onClick={() => onSquareClick(i)} />
      ))}
    </div>
  );
}
