"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";

type AgeWheelPickerProps = {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  onTick?: () => void;
};

const ITEM_WIDTH = 64;

/** Touch-friendly wheel picker inspired by mobile alarm/time controls. */
export function AgeWheelPicker({ value, min = 12, max = 120, onChange, onTick }: AgeWheelPickerProps) {
  const wheelRef = useRef<HTMLDivElement>(null);
  const ages = Array.from({ length: max - min + 1 }, (_, index) => min + index);
  const safeValue = Number.isInteger(value) && value >= min && value <= max ? value : min;

  useEffect(() => {
    const wheel = wheelRef.current;
    if (!wheel) return;

    const index = safeValue - min;
    wheel.scrollTo({ left: index * ITEM_WIDTH, behavior: "auto" });
  }, [min, safeValue]);

  const handleScroll = () => {
    const wheel = wheelRef.current;
    if (!wheel) return;

    const index = Math.round(wheel.scrollLeft / ITEM_WIDTH);
    const nextValue = Math.min(max, Math.max(min, min + index));
    if (nextValue !== safeValue) {
      onTick?.();
      onChange(nextValue);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      const nextValue = Math.max(min, safeValue - 1);
      if (nextValue !== safeValue) { onTick?.(); onChange(nextValue); }
    }
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      const nextValue = Math.min(max, safeValue + 1);
      if (nextValue !== safeValue) { onTick?.(); onChange(nextValue); }
    }
  };

  return (
    <div
      aria-label="Selecciona tu edad"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={safeValue}
      className="age-wheel-picker"
      onKeyDown={handleKeyDown}
      role="spinbutton"
      tabIndex={0}
    >
      <div className="age-wheel-picker__fade age-wheel-picker__fade--left" aria-hidden="true" />
      <div
        ref={wheelRef}
        className="age-wheel-picker__scroller"
        onScroll={handleScroll}
        aria-label="Edades disponibles"
      >
        {ages.map((age) => {
          const distance = Math.abs(age - safeValue);
          return (
            <button
              key={age}
              type="button"
              aria-label={`${age} años`}
              aria-pressed={age === safeValue}
              className={`age-wheel-picker__item ${age === safeValue ? "is-selected" : ""}`}
              data-distance={Math.min(distance, 3)}
              onClick={() => {
                if (age !== safeValue) onTick?.();
                onChange(age);
              }}
            >
              {age}
            </button>
          );
        })}
      </div>
      <div className="age-wheel-picker__selection" aria-hidden="true" />
      <div className="age-wheel-picker__fade age-wheel-picker__fade--right" aria-hidden="true" />
    </div>
  );
}
