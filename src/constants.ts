import type { NoteColor } from "./types";

export const NOTE_PALETTE: Record<NoteColor, { bg: string; header: string }> = {
  yellow: { bg: "#fef3c7", header: "#fde68a" },
  pink: { bg: "#fce7f3", header: "#fbcfe8" },
  blue: { bg: "#dbeafe", header: "#bfdbfe" },
  green: { bg: "#d1fae5", header: "#a7f3d0" },
  purple: { bg: "#e9d5ff", header: "#d8b4fe" },
  orange: { bg: "#fed7aa", header: "#fdba74" },
};

export const NOTE_COLOR_LIST = Object.keys(NOTE_PALETTE) as NoteColor[];

export const MIN_NOTE_WIDTH = 140;
export const MIN_NOTE_HEIGHT = 100;
export const DEFAULT_NOTE_SIZE = { width: 220, height: 180 };
export const TRASH_ZONE_HEIGHT = 80;
