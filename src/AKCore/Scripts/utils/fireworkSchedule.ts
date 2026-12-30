const showStart = new Date(2026, 11, 30, 8);
const eveningStart = new Date(2026, 11, 31, 18);
const midnight = new Date(2027, 0, 1);
const showEnd = new Date(2027, 0, 1, 6);

const subtleCount = 5;
const peakCount = 1070;

/** Number of simultaneous fireworks at the given local time, 0 when the show is off. */
export function getFireworkCount(now: Date): number {
  if (now < showStart || now >= showEnd) {
    return 0;
  }

  if (now < eveningStart) {
    return subtleCount;
  }

  if (now >= midnight) {
    return peakCount;
  }

  const eveningProgress =
    (now.getTime() - eveningStart.getTime()) /
    (midnight.getTime() - eveningStart.getTime());

  return Math.round(subtleCount + (peakCount - subtleCount) * eveningProgress);
}
