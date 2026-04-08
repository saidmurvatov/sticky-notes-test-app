import { useRef, useState } from "react";
import type { Note as NoteType } from "../types";
import { NOTE_PALETTE } from "../constants";

interface NoteProps {
  note: NoteType;
  onUpdate: (id: string, patch: Partial<NoteType>) => void;
}

export function StickyNote({ note, onUpdate }: NoteProps) {
  const [isEditing, setIsEditing] = useState(false);
  const textRef = useRef<HTMLTextAreaElement>(null);

  return (
    <div
      className="note"
      data-note-id={note.id}
      style={{
        left: note.position.x,
        top: note.position.y,
        width: note.size.width,
        height: note.size.height,
        zIndex: note.zIndex,
        backgroundColor: NOTE_PALETTE[note.color].bg,
      }}
    >
      <div
        className="note__header"
        data-drag-handle
        style={{ backgroundColor: NOTE_PALETTE[note.color].header }}
      >
        <div className="note__drag-hint">⠿</div>
      </div>

      <div
        className="note__body"
        onDoubleClick={() => {
          setIsEditing(true);
          requestAnimationFrame(() => textRef.current?.focus());
        }}
      >
        {isEditing ? (
          <textarea
            ref={textRef}
            className="note__textarea"
            value={note.text}
            onChange={(e) => onUpdate(note.id, { text: e.target.value })}
            onBlur={() => setIsEditing(false)}
            placeholder="Type something..."
          />
        ) : (
          <div className="note__text">
            {note.text || (
              <span className="note__placeholder">Double-click to edit</span>
            )}
          </div>
        )}
      </div>

      <div className="note__resize-handle" data-resize-handle />
    </div>
  );
}
