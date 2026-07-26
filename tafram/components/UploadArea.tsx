"use client";

import { useCallback, useState } from "react";
import { useDropzone, type FileRejection } from "react-dropzone";
import { motion } from "framer-motion";
import { ImagePlus, Loader2, AlertCircle } from "lucide-react";

interface UploadAreaProps {
  onImageSelected: (file: File) => void;
}

const ACCEPTED_TYPES = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/heic": [".heic"],
  "image/heif": [".heif"],
  "image/webp": [".webp"],
};

const MAX_FILE_SIZE = 30 * 1024 * 1024; // 30MB

export function UploadArea({ onImageSelected }: UploadAreaProps) {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles: File[], rejections: FileRejection[]) => {
      setError(null);

      if (rejections.length > 0) {
        const rejection = rejections[0];
        if (rejection.errors[0]?.code === "file-too-large") {
          setError("حجم الصورة كبير جدًا، الحد الأقصى 30 ميجابايت");
        } else {
          setError("صيغة الصورة غير مدعومة، يرجى اختيار JPG أو PNG أو HEIC");
        }
        return;
      }

      const file = acceptedFiles[0];
      if (!file) return;

      setIsLoading(true);
      // Slight delay lets the loading state render before the heavy
      // image-decode work in the parent kicks in.
      requestAnimationFrame(() => {
        onImageSelected(file);
      });
    },
    [onImageSelected],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxSize: MAX_FILE_SIZE,
    multiple: false,
    noClick: false,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-md px-4 pb-16"
    >
      <div
        {...getRootProps()}
        className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border bg-card px-8 py-14 text-center shadow-card transition-all duration-300 ${
          isDragActive
            ? "border-gold bg-gold-gradient-soft"
            : "border-gold/20 hover:border-gold/50 hover:bg-gold-gradient-soft"
        }`}
      >
        <input {...getInputProps()} aria-label="اختر صورتك" />

        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient-soft">
          {isLoading ? (
            <Loader2 className="h-7 w-7 animate-spin text-gold" />
          ) : (
            <ImagePlus className="h-7 w-7 text-gold transition-transform duration-300 group-hover:scale-110" />
          )}
        </div>

        <p className="mb-1 text-lg font-semibold text-white">
          {isLoading ? "جاري تحميل الصورة..." : "اختر صورتك"}
        </p>
        <p className="text-sm text-muted">
          {isLoading ? "لحظات ويظهر لك الإطار" : "اسحب الصورة هنا أو اضغط للاختيار"}
        </p>
        <p className="mt-3 text-xs text-muted/70">JPG · PNG · HEIC</p>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </motion.div>
      )}
    </motion.div>
  );
}
