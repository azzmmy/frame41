import { EXPORT_SIZE, ImageTransform, renderComposite } from "./canvas";

/**
 * Renders the final composite at full 4096x4096 resolution and triggers
 * a browser download. Runs entirely client-side — no server round trip.
 */
export async function exportComposite(
  image: HTMLImageElement,
  frame: HTMLImageElement,
  transform: ImageTransform,
  filename = "فريم-تخرج-طب-المنوفية-الدفعة-41.png",
): Promise<void> {
  const canvas = document.createElement("canvas");
  canvas.width = EXPORT_SIZE;
  canvas.height = EXPORT_SIZE;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) {
    throw new Error("تعذر إنشاء سطح الرسم لتصدير الصورة");
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  renderComposite(ctx, image, frame, transform, EXPORT_SIZE);

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((result) => resolve(result), "image/png", 1);
  });

  if (!blob) {
    throw new Error("تعذر إنشاء ملف الصورة");
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Loads an image element from a File (user upload) as a data URL,
 * resolving once fully decoded so canvas draws are safe immediately.
 */
export function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("تعذر تحميل الصورة، يرجى تجربة صورة أخرى"));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error("تعذر قراءة الملف"));
    reader.readAsDataURL(file);
  });
}

/** Loads a static asset (the frame) as an HTMLImageElement. */
export function loadImageFromUrl(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("تعذر تحميل الإطار"));
    img.src = url;
  });
}
