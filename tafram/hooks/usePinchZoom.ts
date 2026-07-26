import { useRef, useCallback } from "react";

interface PinchState {
  initialDistance: number;
  initialScale: number;
}

function getDistance(touches: React.TouchList): number {
  const [a, b] = [touches[0], touches[1]];
  const dx = a.clientX - b.clientX;
  const dy = a.clientY - b.clientY;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Tracks two-finger touch gestures and reports relative scale changes.
 * Kept separate from single-finger drag logic in CanvasEditor so each
 * gesture type stays easy to reason about.
 */
export function usePinchZoom(onScaleChange: (nextScale: number) => void) {
  const pinchState = useRef<PinchState | null>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent, currentScale: number) => {
    if (e.touches.length === 2) {
      pinchState.current = {
        initialDistance: getDistance(e.touches),
        initialScale: currentScale,
      };
    }
  }, []);

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (e.touches.length === 2 && pinchState.current) {
        const newDistance = getDistance(e.touches);
        const ratio = newDistance / pinchState.current.initialDistance;
        onScaleChange(pinchState.current.initialScale * ratio);
      }
    },
    [onScaleChange],
  );

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (e.touches.length < 2) {
      pinchState.current = null;
    }
  }, []);

  return { handleTouchStart, handleTouchMove, handleTouchEnd };
}
