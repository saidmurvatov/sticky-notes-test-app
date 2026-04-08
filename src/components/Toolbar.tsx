import { useState } from "react";
import type { NoteColor } from "../types";
import { NOTE_COLOR_LIST, NOTE_PALETTE } from "../constants";

interface ToolbarProps {
  selectedColor: NoteColor;
  onColorChange: (color: NoteColor) => void;
  onAddNote: () => void;
}

export function Toolbar({ selectedColor, onColorChange, onAddNote }: ToolbarProps) {
  const [expanded, setExpanded] = useState(false);

  const handleColorClick = (color: NoteColor) => {
    onColorChange(color);
    setExpanded(false);
  };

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
          style={{ backgroundColor: NOTE_PALETTE[selectedColor].bg }}
          onClick={() => setExpanded((v) => !v)}
          title="Choose color"
        />
        {expanded && (
          <div className="toolbar__color-palette">
            {NOTE_COLOR_LIST.map((color) => (
              <button
                key={color}
                className={`toolbar__color-swatch${color === selectedColor ? " toolbar__color-swatch--active" : ""}`}
                style={{ backgroundColor: NOTE_PALETTE[color].bg }}
                onClick={() => handleColorClick(color)}
                title={color}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
