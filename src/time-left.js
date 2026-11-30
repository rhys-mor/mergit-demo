// How long a bounty stays open, written for people.

/**
 * Calculates how long a bounty stays open given the deadline and current time.
 * Both arguments are integers of seconds.
 * @param {number|bigint} deadline deadline in seconds
 * @param {number|bigint} now current time in seconds
 * @returns {string}
 */
export function timeLeft(deadline, now) {
  let d = deadline;
  let n = now;
  if (typeof d === "bigint") {
    if (d < 0n) throw new RangeError("deadline cannot be negative");
    d = Number(d);
  }
  if (typeof n === "bigint") {
    if (n < 0n) throw new RangeError("now cannot be negative");
    n = Number(n);
  }

  if (!Number.isInteger(d) || d < 0) throw new RangeError("deadline must be a non-negative integer");
  if (!Number.isInteger(n) || n < 0) throw new RangeError("now must be a non-negative integer");

  if (n > d) return "expired";

  const diff = d - n;
  if (diff < 60) return "<1m";

  const totalMinutes = Math.floor(diff / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const days = Math.floor(hours / 24);
  const remHours = hours % 24;

  if (days >= 1) {
    return `${days}d ${remHours}h`;
  }

  if (hours >= 1) {
    return `${hours}h ${minutes}m`;
  }

  return `${minutes}m`;
}