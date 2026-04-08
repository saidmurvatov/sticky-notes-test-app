import { useCallback, useRef } from "react";
import type { Position } from "../types";

interface PointerDragCallbacks {
  onStart?: (pointer: Position, e: React.PointerEvent) => boolean | void;
  onMove?: (pointer: Position, delta: Position) => void;
  onEnd?: (pointer: Position, delta: Position) => void;
}

export function usePointerDrag(callbacks: PointerDragCallbacks) {
  const startPos = useRef<Position | null>(null);
  const cbRef = useRef(callbacks);
  cbRef.current = callbacks;

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    if (e.button !== 0) return;
    const pointer = { x: e.clientX, y: e.clientY };
    if (cbRef.current.onStart?.(pointer, e) === false) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startPos.current = pointer;
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!startPos.current) return;
    const delta = {
      x: e.clientX - startPos.current.x,
      y: e.clientY - startPos.current.y,
    };
    cbRef.current.onMove?.({ x: e.clientX, y: e.clientY }, delta);
  }, []);

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    if (!startPos.current) return;
    const delta = {
      x: e.clientX - startPos.current.x,
      y: e.clientY - startPos.current.y,
    };
    startPos.current = null;
    e.currentTarget.releasePointerCapture(e.pointerId);
    cbRef.current.onEnd?.({ x: e.clientX, y: e.clientY }, delta);
  }, []);

  return { onPointerDown, onPointerMove, onPointerUp };
}
