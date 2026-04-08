import { useRef, useState } from "react";
import type { NoteColor, Position, Size } from "../types";
import {
  DEFAULT_NOTE_SIZE,
  MIN_NOTE_WIDTH,
  MIN_NOTE_HEIGHT,
  TRASH_ZONE_HEIGHT,
} from "../constants";
import { useNotes } from "../hooks/useNotes";
import { usePointerDrag } from "../hooks/usePointerDrag";
import { StickyNote } from "./Note";
import { TrashZone } from "./TrashZone";
import { Toolbar } from "./Toolbar";

interface DragInfo {
  type: "move" | "resize";
  noteId: string;
  element: HTMLElement;
  startPosition: Position;
  startSize: Size;
}

export function Board() {
  const { notes, addNote, updateNote, removeNote, bringToFront } = useNotes();
  const [selectedColor, setSelectedColor] = useState<NoteColor>("yellow");
  const [isDraggingNote, setIsDraggingNote] = useState(false);
  const [isOverTrash, setIsOverTrash] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);
  const noteCountRef = useRef(0);
  const dragRef = useRef<DragInfo | null>(null);
  const isOverTrashRef = useRef(false);

  const handleAddNote = () => {
    const offset = (noteCountRef.current % 10) * 25;
    noteCountRef.current++;
    addNote(
      { x: 80 + offset, y: 80 + offset },
      { ...DEFAULT_NOTE_SIZE },
      selectedColor,
    );
  };

  const pointerHandlers = usePointerDrag({
    onStart: (_, e) => {
      const target = e.target as HTMLElement;
      const noteEl = target.closest<HTMLElement>("[data-note-id]");
      if (!noteEl) return false;

      const noteId = noteEl.dataset.noteId!;
      const dragHandle = target.closest<HTMLElement>("[data-drag-handle]");
      const resizeHandle = target.closest<HTMLElement>("[data-resize-handle]");

      if (!dragHandle && !resizeHandle) {
        bringToFront(noteId);
        return false;
      }

      e.preventDefault();
      bringToFront(noteId);

      if (dragHandle) {
        dragRef.current = {
          type: "move",
          noteId,
          element: noteEl,
          startPosition: { x: noteEl.offsetLeft, y: noteEl.offsetTop },
          startSize: { width: 0, height: 0 },
        };
        setIsDraggingNote(true);
      } else {
        dragRef.current = {
          type: "resize",
          noteId,
          element: noteEl,
          startPosition: { x: 0, y: 0 },
          startSize: {
            width: noteEl.offsetWidth,
            height: noteEl.offsetHeight,
          },
        };
      }
    },

    onMove: (pointer, delta) => {
      const info = dragRef.current;
      if (!info) return;

      if (info.type === "move") {
        info.element.style.transform = `translate(${delta.x}px, ${delta.y}px)`;
        const over = pointer.y >= window.innerHeight - TRASH_ZONE_HEIGHT;
        if (over !== isOverTrashRef.current) {
          isOverTrashRef.current = over;
          setIsOverTrash(over);
        }
      } else {
        info.element.style.width = `${Math.max(MIN_NOTE_WIDTH, info.startSize.width + delta.x)}px`;
        info.element.style.height = `${Math.max(MIN_NOTE_HEIGHT, info.startSize.height + delta.y)}px`;
      }
    },

    onEnd: (pointer, delta) => {
      const info = dragRef.current;
      if (!info) return;
      dragRef.current = null;

      if (info.type === "move") {
        info.element.style.transform = "";
        const over = pointer.y >= window.innerHeight - TRASH_ZONE_HEIGHT;

        setIsDraggingNote(false);
        isOverTrashRef.current = false;
        setIsOverTrash(false);

        if (over) {
          removeNote(info.noteId);
        } else {
          updateNote(info.noteId, {
            position: {
              x: info.startPosition.x + delta.x,
              y: info.startPosition.y + delta.y,
            },
          });
        }
      } else {
        info.element.style.width = "";
        info.element.style.height = "";
        updateNote(info.noteId, {
          size: {
            width: Math.max(MIN_NOTE_WIDTH, info.startSize.width + delta.x),
            height: Math.max(MIN_NOTE_HEIGHT, info.startSize.height + delta.y),
          },
        });
      }
    },
  });

  return (
    <div className="board" ref={boardRef} {...pointerHandlers}>
      <Toolbar
        selectedColor={selectedColor}
        onColorChange={setSelectedColor}
        onAddNote={handleAddNote}
      />

      {notes.map((note) => (
        <StickyNote key={note.id} note={note} onUpdate={updateNote} />
      ))}

      <TrashZone isActive={isDraggingNote} isHovered={isOverTrash} />
    </div>
  );
}
