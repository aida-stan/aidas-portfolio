export const IDLE_PERIOD_SEC = 30;
export const IDLE_DEG_PER_SEC = 360 / IDLE_PERIOD_SEC;
export const MAX_DEG_PER_SEC = 360;
export const EASE_MS = 6000;
export const NEAR_ZERO_DEG_PER_SEC = 6;
export const TAP_MOVE_PX = 12;

export const RING_IMAGE_WIDTH = 680;
export const RING_IMAGE_HEIGHT = 644;
export const RING_CENTER_X = 359.5;
export const RING_CENTER_Y = 311.5;
export const RING_RADIUS = 302;
export const HIT_STROKE_WIDTH = 80;

export type IdleSign = 1 | -1;

export function clampVelocity(velocity: number) {
  return Math.min(MAX_DEG_PER_SEC, Math.max(-MAX_DEG_PER_SEC, velocity));
}

export function shortestAngleDelta(fromDeg: number, toDeg: number) {
  return ((((toDeg - fromDeg) % 360) + 540) % 360) - 180;
}

export function pointerAngleDeg(clientX: number, clientY: number, centerX: number, centerY: number) {
  return (Math.atan2(clientY - centerY, clientX - centerX) * 180) / Math.PI;
}

export function idleTargetVelocity(paused: boolean, reducedMotion: boolean, idleSign: IdleSign) {
  if (paused || reducedMotion) return 0;
  return idleSign * IDLE_DEG_PER_SEC;
}

export function easeVelocity(from: number, to: number, t: number) {
  const clamped = Math.min(1, Math.max(0, t));
  const eased = 1 - (1 - clamped) ** 3;
  return from + (to - from) * eased;
}

export function shouldStickyStop(dragMoved: boolean, velocity: number) {
  return !dragMoved || Math.abs(velocity) < NEAR_ZERO_DEG_PER_SEC;
}

export function signFromVelocity(velocity: number, fallback: IdleSign): IdleSign {
  if (velocity > 0) return 1;
  if (velocity < 0) return -1;
  return fallback;
}

export function tickAngle(angleDeg: number, velocityDegPerSec: number, dtSec: number) {
  return angleDeg + velocityDegPerSec * dtSec;
}

export const RING_TRANSFORM_ORIGIN = `${(RING_CENTER_X / RING_IMAGE_WIDTH) * 100}% ${(RING_CENTER_Y / RING_IMAGE_HEIGHT) * 100}%`;
