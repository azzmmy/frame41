/**
 * Core canvas math shared between the live editor preview and the
 * final high-resolution export. Keeping this logic in one place
 * guarantees the exported PNG matches the editor pixel-for-pixel.
 */

export interface ImageTransform {
  /** Horizontal offset of the image center, in preview-space pixels, relative to the frame center. */
  x: number;
  /** Vertical offset of the image center, in preview-space pixels, relative to the frame center. */
  y: number;
  /** Uniform scale multiplier applied on top of the "cover" base scale. */
  scale: number;
  /** Rotation in degrees, -180 to 180. */
  rotation: number;
}

export const DEFAULT_TRANSFORM: ImageTransform = {
  x: 0,
  y: 0,
  scale: 1,
  rotation: 0,
};

export const MIN_SCALE = 0.5;
export const MAX_SCALE = 4;
export const MIN_ROTATION = -180;
export const MAX_ROTATION = 180;

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Computes the base "cover" scale so the image always fills the square
 * frame area with no blank space, regardless of portrait/landscape
 * orientation or aspect ratio.
 */
export function getCoverScale(
  imageWidth: number,
  imageHeight: number,
  frameSize: number,
): number {
  return Math.max(frameSize / imageWidth, frameSize / imageHeight);
}

/**
 * Draws the user photo, transformed, into a square canvas context, then
 * draws the frame on top. Used identically by the live preview (small
 * canvas) and the exporter (4096x4096 canvas) — only `size` differs.
 */
export function renderComposite(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  frame: HTMLImageElement,
  transform: ImageTransform,
  size: number,
): void {
  ctx.clearRect(0, 0, size, size);
  ctx.save();

  // Clip to the square canvas bounds (frame is always square, 1:1).
  ctx.beginPath();
  ctx.rect(0, 0, size, size);
  ctx.clip();

  const baseScale = getCoverScale(image.naturalWidth, image.naturalHeight, size);
  const finalScale = baseScale * transform.scale;

  const centerX = size / 2 + (transform.x / DEFAULT_PREVIEW_SIZE) * size;
  const centerY = size / 2 + (transform.y / DEFAULT_PREVIEW_SIZE) * size;

  ctx.translate(centerX, centerY);
  ctx.rotate((transform.rotation * Math.PI) / 180);
  ctx.scale(finalScale, finalScale);
  ctx.drawImage(
    image,
    -image.naturalWidth / 2,
    -image.naturalHeight / 2,
    image.naturalWidth,
    image.naturalHeight,
  );

  ctx.restore();

  // Frame always sits fixed on top, filling the full canvas.
  ctx.drawImage(frame, 0, 0, size, size);
}

/**
 * The reference size (px) the on-screen editor stage is designed at.
 * transform.x / transform.y are stored in this coordinate space so they
 * can be scaled proportionally to any output resolution (preview or 4K export).
 */
export const DEFAULT_PREVIEW_SIZE = 500;

export const EXPORT_SIZE = 4096;
