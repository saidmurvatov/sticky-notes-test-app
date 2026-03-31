import { memo, useCallback, useRef, useState } from "react";
import type { Note as NoteType, Position } from "../types";
import { usePointerDrag } from "../hooks/usePointerDrag";

const NOTE_COLORS: Record<string, string> = {
  yellow: "#fef3c7",
  pink: "#fce7f3",
  blue: "#dbeafe",
  green: "#d1fae5",
  purple: "#e9d5ff",
  orange: "#fed7aa",
};

const NOTE_HEADER_COLORS: Record<string, string> = {
  yellow: "#fde68a",
  pink: "#fbcfe8",
  blue: "#bfdbfe",
  green: "#a7f3d0",
  purple: "#d8b4fe",
  orange: "#fdba74",
};

const MIN_WIDTH = 140;
const MIN_HEIGHT = 100;

interface NoteProps {
  note: NoteType;
  onUpdate: (id: string, patch: Partial<NoteType>) => void;
  onBringToFront: (id: string) => void;
  onDragStateChange: (isDragging: boolean) => void;
  onCheckTrash: (pointer: Position) => boolean;
  onRemove: (id: string) => void;
}

export const StickyNote = memo(function StickyNote({
  note,
  onUpdate,
  onBringToFront,
  onDragStateChange,
  onCheckTrash,
  onRemove,
}: NoteProps) {
  const [isEditing, setIsEditing] = useState(false);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const noteOrigin = useRef<Position>({ x: note.position.x, y: note.position.y });

  // --- Dragging Logic ---
  const moveDrag = usePointerDrag({
    onStart: () => {
      noteOrigin.current = { x: note.position.x, y: note.position.y };
      onBringToFront(note.id);
      onDragStateChange(true);
    },
    onMove: (_pointer, delta) => {
      onUpdate(note.id, {
        position: {
          x: noteOrigin.current.x + delta.x,
          y: noteOrigin.current.y + delta.y,
        },
      });
      onCheckTrash(_pointer);
    },
    onEnd: (pointer) => {
      onDragStateChange(false);
      if (onCheckTrash(pointer)) {
        onRemove(note.id);
      }
    },
  });

  // --- Resize drag ---
  const sizeOrigin = useRef({ width: note.size.width, height: note.size.height });
  const resizeDrag = usePointerDrag({
    onStart: () => {
      sizeOrigin.current = { width: note.size.width, height: note.size.height };
      onBringToFront(note.id);
    },
    onMove: (_pointer, delta) => {
      onUpdate(note.id, {
        size: {
          width: Math.max(MIN_WIDTH, sizeOrigin.current.width + delta.x),
          height: Math.max(MIN_HEIGHT, sizeOrigin.current.height + delta.y),
        },
      });
    },
  });

  const handleDoubleClick = useCallback(() => {
    setIsEditing(true);
    requestAnimationFrame(() => textRef.current?.focus());
  }, []);

  const handleTextBlur = useCallback(() => {
    setIsEditing(false);
  }, []);

  const handleTextChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onUpdate(note.id, { text: e.target.value });
    },
    [note.id, onUpdate],
  );

  const handleNotePointerDown = useCallback(() => {
    onBringToFront(note.id);
  }, [note.id, onBringToFront]);

  return (
    <div
      className="note"
      style={{
        left: note.position.x,
        top: note.position.y,
        width: note.size.width,
        height: note.size.height,
        zIndex: note.zIndex,
        backgroundColor: NOTE_COLORS[note.color],
      }}
      onPointerDown={handleNotePointerDown}
    >
      <div
        className="note__header"
        style={{ backgroundColor: NOTE_HEADER_COLORS[note.color] }}
        {...moveDrag}
      >
        <div className="note__drag-hint">⠿</div>
      </div>

      <div className="note__body" onDoubleClick={handleDoubleClick}>
        {isEditing ? (
          <textarea
            ref={textRef}
            className="note__textarea"
            value={note.text}
            onChange={handleTextChange}
            onBlur={handleTextBlur}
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

      <div className="note__resize-handle" {...resizeDrag} />
    </div>
  );
});
