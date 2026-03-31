import { useCallback, useRef, useState } from "react";
import type { NoteColor, Position } from "../types";
import { useNotes } from "../hooks/useNotes";
import { StickyNote } from "./Note";
import { TrashZone } from "./TrashZone";
import { Toolbar } from "./Toolbar";

const DEFAULT_NOTE_SIZE = { width: 220, height: 180 };
const TRASH_ZONE_HEIGHT = 80;

export function Board() {
  const { notes, addNote, updateNote, removeNote, bringToFront } = useNotes();
  const [selectedColor, setSelectedColor] = useState<NoteColor>("yellow");
  const [isDraggingNote, setIsDraggingNote] = useState(false);
  const [isOverTrash, setIsOverTrash] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);
  const noteCountRef = useRef(0);

  const handleAddNote = useCallback(() => {
    const offset = (noteCountRef.current % 10) * 25;
    noteCountRef.current++;
    const position: Position = { x: 80 + offset, y: 80 + offset };
    addNote(position, { ...DEFAULT_NOTE_SIZE }, selectedColor);
  }, [addNote, selectedColor]);

  const checkTrash = useCallback((pointer: Position): boolean => {
    const windowHeight = window.innerHeight;
    const over = pointer.y >= windowHeight - TRASH_ZONE_HEIGHT;
    setIsOverTrash(over);
    return over;
  }, []);

  const handleDragStateChange = useCallback((dragging: boolean) => {
    setIsDraggingNote(dragging);
    if (!dragging) {
      setIsOverTrash(false);
    }
  }, []);

  return (
    <div className="board" ref={boardRef}>
      <Toolbar
        selectedColor={selectedColor}
        onColorChange={setSelectedColor}
        onAddNote={handleAddNote}
      />

      {notes.map((note) => (
        <StickyNote
          key={note.id}
          note={note}
          onUpdate={updateNote}
          onBringToFront={bringToFront}
          onDragStateChange={handleDragStateChange}
          onCheckTrash={checkTrash}
          onRemove={removeNote}
        />
      ))}

      <TrashZone isActive={isDraggingNote} isHovered={isOverTrash} />
    </div>
  );
}
