"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImageTransform } from "@/utils/canvas";
import { exportComposite } from "@/utils/export";

interface DownloadButtonProps {
  image: HTMLImageElement | null;
  frame: HTMLImageElement | null;
  transform: ImageTransform;
}

export function DownloadButton({ image, frame, transform }: DownloadButtonProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDownload = async () => {
    if (!image || !frame || isExporting) return;
    setError(null);
    setIsExporting(true);
    try {
      await exportComposite(image, frame, transform);
    } catch (err) {
      setError(err instanceof Error ? err.message : "حدث خطأ أثناء تحميل الصورة");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="mx-auto mt-6 w-full max-w-sm px-4 pb-16"
    >
      <Button
        size="lg"
        onClick={handleDownload}
        disabled={!image || !frame || isExporting}
        data-download-trigger
        className="w-full"
      >
        {isExporting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            جاري التحميل...
          </>
        ) : (
          <>
            <Download className="h-5 w-5" />
            تحميل الصورة
          </>
        )}
      </Button>

      {error && (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </motion.div>
  );
}
