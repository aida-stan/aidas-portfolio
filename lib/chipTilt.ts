const MAX_ROTATE_DEG = 15;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/** nx/ny are pointer position in the chip, -1 (left/top) to 1 (right/bottom). */
export function computeChipTilt(nx: number, ny: number, maxRotateDeg = MAX_ROTATE_DEG) {
  return {
    rotateX: clamp(-ny, -1, 1) * maxRotateDeg,
    rotateY: clamp(nx, -1, 1) * maxRotateDeg,
  };
}
