import { memo, useCallback, useState } from "react";
import type { NoteColor } from "../types";

const COLORS: NoteColor[] = [
  "yellow",
  "pink",
  "blue",
  "green",
  "purple",
  "orange",
];

const COLOR_VALUES: Record<NoteColor, string> = {
  yellow: "#fef3c7",
  pink: "#fce7f3",
  blue: "#dbeafe",
  green: "#d1fae5",
  purple: "#e9d5ff",
  orange: "#fed7aa",
};

interface ToolbarProps {
  selectedColor: NoteColor;
  onColorChange: (color: NoteColor) => void;
  onAddNote: () => void;
}

export const Toolbar = memo(function Toolbar({
  selectedColor,
  onColorChange,
  onAddNote,
}: ToolbarProps) {
  const [expanded, setExpanded] = useState(false);

  const handleColorClick = useCallback(
    (color: NoteColor) => {
      onColorChange(color);
      setExpanded(false);
    },
    [onColorChange],
  );

  return (
    <div className="toolbar">
      <button
        className="toolbar__add-btn"
        onClick={onAddNote}
        title="Add new note"
      >
        +
        <span>New Note</span>
      </button>

      <div className="toolbar__color-picker">
        <button
          className="toolbar__color-toggle"
          style={{ backgroundColor: COLOR_VALUES[selectedColor] }}
          onClick={() => setExpanded((v) => !v)}
          title="Choose color"
        />
        {expanded && (
          <div className="toolbar__color-palette">
            {COLORS.map((color) => (
              <button
                key={color}
                className={`toolbar__color-swatch${color === selectedColor ? " toolbar__color-swatch--active" : ""}`}
                style={{ backgroundColor: COLOR_VALUES[color] }}
                onClick={() => handleColorClick(color)}
                title={color}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
});
