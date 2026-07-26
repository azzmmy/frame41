"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { UploadArea } from "@/components/UploadArea";
import { CanvasEditor } from "@/components/CanvasEditor";
import { Controls } from "@/components/Controls";
import { DownloadButton } from "@/components/DownloadButton";
import { Footer } from "@/components/Footer";
import { useCanvas } from "@/hooks/useCanvas";
import { clamp, MAX_ROTATION, MIN_ROTATION } from "@/utils/canvas";
import { loadImageFromFile } from "@/utils/export";

export default function Home() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const { canvasRef, frame, frameError, transform, setTransform, resetTransform } =
    useCanvas(image);

  const handleImageSelected = useCallback(async (file: File) => {
    setLoadError(null);
    try {
      const img = await loadImageFromFile(file);
      setImage(img);
    } catch (err) {
      setLoadError(
        err instanceof Error ? err.message : "تعذر تحميل الصورة، يرجى تجربة صورة أخرى",
      );
    }
  }, []);

  // Warn before an accidental refresh while the user is mid-edit.
  useEffect(() => {
    if (!image) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [image]);

  // Desktop keyboard shortcuts: R to reset, D to download.
  // Ctrl/Cmd + wheel zoom is handled directly in CanvasEditor's wheel listener.
  useEffect(() => {
    if (!image) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (["INPUT", "TEXTAREA"].includes(target.tagName)) return;

      if (e.key.toLowerCase() === "r") {
        resetTransform();
      } else if (e.key.toLowerCase() === "d") {
        e.preventDefault();
        document
          .querySelector<HTMLButtonElement>("[data-download-trigger]")
          ?.click();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [image, resetTransform]);

  const handleRotationChange = useCallback(
    (rotation: number) => {
      setTransform((prev) => ({
        ...prev,
        rotation: clamp(rotation, MIN_ROTATION, MAX_ROTATION),
      }));
    },
    [setTransform],
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-radial-glow" />

      <div className="relative">
        <Header />

        <AnimatePresence mode="wait">
          {!image ? (
            <motion.div
              key="upload"
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
            >
              <UploadArea onImageSelected={handleImageSelected} />
              {loadError && (
                <div className="mx-auto flex w-full max-w-md items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{loadError}</span>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="editor"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <CanvasEditor
                canvasRef={canvasRef}
                transform={transform}
                setTransform={setTransform}
                onReset={resetTransform}
                frameLoaded={!!frame}
                frameError={frameError}
              />
              <Controls
                rotation={transform.rotation}
                onRotationChange={handleRotationChange}
                onReset={resetTransform}
              />
              <DownloadButton image={image} frame={frame} transform={transform} />
            </motion.div>
          )}
        </AnimatePresence>

        <Footer />
      </div>
    </main>
  );
}
