"use client";

import { ITestGameOption } from "@/types";

type Props = {
  options: ITestGameOption[];
  value: number;
  onChange: (value: number) => void;
};

function StepSlider({ options, value, onChange }: Props) {
  return (
    <div className="space-y-4">
      <input
        type="range"
        min={0}
        max={options?.length - 1}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full cursor-pointer accent-[#2bb673]"
      />

      <div className="flex justify-between">
        {options?.map((o) => (
          <button
            key={o.mark}
            onClick={() => onChange(o.mark)}
            className="flex flex-col items-center gap-1 text-xs"
          >
            <span
              className={`w-3 h-3 rounded-full ${
                value === o.mark ? "bg-[#2bb673]" : "bg-gray-300"
              }`}
            />
            <span>{o.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default StepSlider;
