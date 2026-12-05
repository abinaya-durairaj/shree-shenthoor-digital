import React from "react";

// Read-only star display (supports half stars visually rounded down for simplicity)
export function StarRow({ rating = 0, size = 16 }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <span className="star-row" style={{ fontSize: size }} aria-label={`${rating} out of 5 stars`}>
      {stars.map((s) => (
        <span key={s} className={s <= Math.round(rating) ? "" : "star-empty"}>★</span>
      ))}
    </span>
  );
}

// Clickable star picker for the "write a review" form
export function StarPicker({ value, onChange }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="star-picker" role="radiogroup" aria-label="Rating">
      {stars.map((s) => (
        <span
          key={s}
          role="radio"
          aria-checked={value === s}
          tabIndex={0}
          className={s <= value ? "picked" : ""}
          onClick={() => onChange(s)}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onChange(s)}
          style={{ marginRight: 4 }}
        >
          ★
        </span>
      ))}
    </div>
  );
}
