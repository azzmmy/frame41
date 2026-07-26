"use client";

import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import {
  DEFAULT_PREVIEW_SIZE,
  ImageTransform,
  MAX_SCALE,
  MIN_SCALE,
  clamp,
} from "@/utils/canvas";
import { usePinchZoom } from "@/hooks/usePinchZoom";

interface CanvasEditorProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  transform: ImageTransform;
  setTransform: React.Dispatch<React.SetStateAction<ImageTransform>>;
  onReset: () => void;
  frameLoaded: boolean;
  frameError: string | null;
}

const DOUBLE_TAP_MS = 300;

export function CanvasEditor({
  canvasRef,
  transform,
  setTransform,
  onReset,
  frameLoaded,
  frameError,
}: CanvasEditorProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ x: number; y: number } | null>(null);
  const lastTapRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const applyScale = useCallback(
    (nextScale: number) => {
      setTransform((prev) => ({
        ...prev,
        scale: clamp(nextScale, MIN_SCALE, MAX_SCALE),
      }));
    },
    [setTransform],
  );

  const { handleTouchStart, handleTouchMove, handleTouchEnd } =
    usePinchZoom(applyScale);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture(e.pointerId);
    dragState.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragState.current) return;
      const dx = e.clientX - dragState.current.x;
      const dy = e.clientY - dragState.current.y;
      dragState.current = { x: e.clientX, y: e.clientY };
      setTransform((prev) => ({ ...prev, x: prev.x + dx, y: prev.y + dy }));
    },
    [setTransform],
  );

  const handlePointerUp = useCallback(() => {
    dragState.current = null;
    setIsDragging(false);
  }, []);

  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault();
      const delta = -e.deltaY * 0.0015;
      applyScale(transform.scale + delta * transform.scale);
    },
    [applyScale, transform.scale],
  );

  const handleDoubleClick = useCallback(() => {
    onReset();
  }, [onReset]);

  const handleTapForDoubleTap = useCallback(() => {
    const now = Date.now();
    if (now - lastTapRef.current < DOUBLE_TAP_MS) {
      onReset();
    }
    lastTapRef.current = now;
  }, [onReset]);

  const handleTouchStartCombined = useCallback(
    (e: React.TouchEvent) => {
      handleTapForDoubleTap();
      handleTouchStart(e, transform.scale);
    },
    [handleTapForDoubleTap, handleTouchStart, transform.scale],
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-sm px-4"
    >
      <div
        ref={stageRef}
        className="canvas-stage relative aspect-square w-full touch-none overflow-hidden rounded-2xl border border-gold/25 bg-card shadow-gold-lg"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        onDoubleClick={handleDoubleClick}
        onTouchStart={handleTouchStartCombined}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ cursor: isDragging ? "grabbing" : "grab" }}
      >
        <canvas
          ref={canvasRef}
          width={DEFAULT_PREVIEW_SIZE}
          height={DEFAULT_PREVIEW_SIZE}
          className="pointer-events-none h-full w-full select-none"
        />

        {!frameLoaded && !frameError && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-sm">
            <Loader2 className="h-8 w-8 animate-spin text-gold" />
          </div>
        )}

        {frameError && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/80 px-6 text-center text-sm text-red-300">
            {frameError}
          </div>
        )}
      </div>

      <p className="mt-4 text-center text-xs text-muted/80">
        اسحب لتحريك الصورة · قرّب بعجلة الفأرة أو بإصبعين · اضغط مرتين للإعادة
      </p>
    </motion.div>
  );
}
