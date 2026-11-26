"use client";

import { MinusIcon, PlusIcon } from "@/components/Icons";

// A − 1 + control. `label` is read out by screen readers.
export default function Quantity({ value, max, onChange, label = "Quantity" }) {
  return (
    <div className="qty" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="One fewer">
        <MinusIcon size={18} />
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="One more">
        <PlusIcon size={18} />
      </button>
    </div>
  );
}
