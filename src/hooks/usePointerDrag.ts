import { useCallback, useRef } from "react";
import type { Position } from "../types";

interface PointerDragCallbacks {
  onStart?: (pointer: Position) => void;
  onMove?: (pointer: Position, delta: Position) => void;
  onEnd?: (pointer: Position) => void;
}

/**
 * Generic pointer-based drag hook. Uses pointer capture for reliable
 * cross-browser tracking even when the cursor leaves the element.
 */
export function usePointerDrag(callbacks: PointerDragCallbacks) {
  const startPos = useRef<Position | null>(null);
  const cbRef = useRef(callbacks);
  cbRef.current = callbacks;

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    startPos.current = { x: e.clientX, y: e.clientY };
    cbRef.current.onStart?.({ x: e.clientX, y: e.clientY });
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
    startPos.current = null;
    e.currentTarget.releasePointerCapture(e.pointerId);
    cbRef.current.onEnd?.({ x: e.clientX, y: e.clientY });
  }, []);

  return { onPointerDown, onPointerMove, onPointerUp };
}
