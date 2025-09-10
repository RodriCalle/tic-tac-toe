type ControlsProps = {
  onReset: () => void;
};

export default function Controls({ onReset }: ControlsProps) {
  return (
    <button
      onClick={onReset}
      className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
    >
      Reiniciar
    </button>
  );
}
