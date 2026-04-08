import { useRef, useState } from "react";
import type { Note, NoteColor, Position, Size } from "../types";

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const nextZIndexRef = useRef(1);

  const addNote = (position: Position, size: Size, color: NoteColor) => {
    const z = nextZIndexRef.current++;
    setNotes((prev) => [
      ...prev,
      { id: generateId(), position, size, text: "", color, zIndex: z },
    ]);
  };

  const updateNote = (id: string, patch: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...patch } : n)),
    );
  };

  const removeNote = (id: string) => {
    setNotes((prev) => {
      const remaining = prev.filter((n) => n.id !== id);
      if (remaining.length === 0) {
        nextZIndexRef.current = 1;
        return remaining;
      }
      const ranks = new Map<number, number>();
      [...remaining]
        .map((n) => n.zIndex)
        .sort((a, b) => a - b)
        .forEach((z, i) => ranks.set(z, i + 1));
      nextZIndexRef.current = remaining.length + 1;
      return remaining.map((n) => ({ ...n, zIndex: ranks.get(n.zIndex)! }));
    });
  };

  const bringToFront = (id: string) => {
    const z = nextZIndexRef.current++;
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, zIndex: z } : n)),
    );
  };

  return { notes, addNote, updateNote, removeNote, bringToFront };
}
