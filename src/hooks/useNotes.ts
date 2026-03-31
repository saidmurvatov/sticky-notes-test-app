import { useCallback, useRef, useState } from "react";
import type { Note, NoteColor, Position, Size } from "../types";

let nextZIndex = 1;

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const notesRef = useRef(notes);
  notesRef.current = notes;

  const addNote = useCallback(
    (position: Position, size: Size, color: NoteColor) => {
      const note: Note = {
        id: generateId(),
        position,
        size,
        text: "",
        color,
        zIndex: nextZIndex++,
      };
      setNotes((prev) => [...prev, note]);
    },
    [],
  );

  const updateNote = useCallback((id: string, patch: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...patch } : n)),
    );
  }, []);

  const removeNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const bringToFront = useCallback((id: string) => {
    const z = nextZIndex++;
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, zIndex: z } : n)),
    );
  }, []);

  return { notes, addNote, updateNote, removeNote, bringToFront };
}
