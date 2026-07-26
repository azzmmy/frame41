import { useCallback, useEffect, useRef, useState } from "react";
import {
  DEFAULT_PREVIEW_SIZE,
  DEFAULT_TRANSFORM,
  ImageTransform,
  renderComposite,
} from "@/utils/canvas";
import { loadImageFromUrl } from "@/utils/export";

interface UseCanvasResult {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  frame: HTMLImageElement | null;
  frameError: string | null;
  transform: ImageTransform;
  setTransform: React.Dispatch<React.SetStateAction<ImageTransform>>;
  resetTransform: () => void;
}

/**
 * Owns the live editor preview: loads the fixed frame once, keeps the
 * user's transform state, and re-renders the preview canvas on every
 * transform change via requestAnimationFrame for smooth 60fps updates.
 */
export function useCanvas(image: HTMLImageElement | null): UseCanvasResult {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [frame, setFrame] = useState<HTMLImageElement | null>(null);
  const [frameError, setFrameError] = useState<string | null>(null);
  const [transform, setTransform] = useState<ImageTransform>(DEFAULT_TRANSFORM);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadImageFromUrl("/frame.png")
      .then((img) => {
        if (!cancelled) setFrame(img);
      })
      .catch(() => {
        if (!cancelled) setFrameError("تعذر تحميل الإطار، يرجى المحاولة لاحقًا");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !image || !frame) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    renderComposite(ctx, image, frame, transform, DEFAULT_PREVIEW_SIZE);
  }, [image, frame, transform]);

  useEffect(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(draw);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [draw]);

  const resetTransform = useCallback(() => {
    setTransform(DEFAULT_TRANSFORM);
  }, []);

  return { canvasRef, frame, frameError, transform, setTransform, resetTransform };
}
