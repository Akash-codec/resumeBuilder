import React from "react";

const ColorPalette = ({ colors, isSelected, onSelect }) => {
  return (
    <div
      className={`flex h-28 overflow-hidden border-2 bg-secondary-blue ${
        isSelected ? "border-accent" : "border-none"
      }`}
    >
      {colors.map((color, index) => (
        <div
          key={`color_${index}`}
          className="flex-1"
          style={{ backgroundColor: color }}
          onClick={onSelect}
        />
      ))}
    </div>
  );
};

export default ColorPalette;
