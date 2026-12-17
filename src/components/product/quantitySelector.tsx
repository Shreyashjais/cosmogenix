"use client";

interface Props {
  qty: number;
  setQty: React.Dispatch<React.SetStateAction<number>>;
}

function QuantitySelector({ qty, setQty }: Props) {
  return (
    <div className="flex items-center rounded-full px-1 gap-4">
      <button
        className="cursor-pointer w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50 active:scale-90 transition-all"
        onClick={() => setQty((prev) => Math.max(1, prev - 1))}
      >
        -
      </button>
      <span className="min-w-[20px] text-center font-medium">{qty}</span>
      <button
        className="cursor-pointer w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50 active:scale-90 transition-all"
        onClick={() => setQty((prev) => prev + 1)}
      >
        +
      </button>
    </div>
  );
}

export default QuantitySelector;
