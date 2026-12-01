/**
 * Draws an image onto a 2D canvas using object-fit: cover semantics
 * in CSS pixel dimensions (expects DPR transform already applied to ctx).
 */
export function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  targetWidth: number,
  targetHeight: number,
): void {
  const imgWidth = img.naturalWidth || img.width;
  const imgHeight = img.naturalHeight || img.height;

  if (!imgWidth || !imgHeight || !targetWidth || !targetHeight) {
    return;
  }

  const imgRatio = imgWidth / imgHeight;
  const targetRatio = targetWidth / targetHeight;

  let drawWidth = targetWidth;
  let drawHeight = targetHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (targetRatio > imgRatio) {
    // Viewport is wider than image aspect ratio
    drawWidth = targetWidth;
    drawHeight = targetWidth / imgRatio;
    offsetX = 0;
    offsetY = (targetHeight - drawHeight) * 0.5;
  } else {
    // Viewport is taller than image aspect ratio (e.g. mobile portrait 9:16)
    drawHeight = targetHeight;
    drawWidth = targetHeight * imgRatio;
    offsetX = (targetWidth - drawWidth) * 0.5;
    offsetY = 0;
  }

  ctx.clearRect(0, 0, targetWidth, targetHeight);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}
