// Local mock of the Little Lemon reservations API.
// Deterministic: the same date always produces the same available times.

const SLOTS = [];
for (let h = 17; h <= 23; h += 1) {
  SLOTS.push(`${h}:00`);
  SLOTS.push(`${h}:30`); // last slot is 23:30
}

/** Seeded pseudo-random generator (mulberry32). Returns a function giving values in [0, 1). */
export const seededRandom = (seed) => {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/** Formats a Date as YYYY-MM-DD using the local calendar day. */
export const toDateString = (date = new Date()) => {
  const d = date instanceof Date ? date : new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export const todayString = () => toDateString(new Date());

// Accepts a Date or a "YYYY-MM-DD" string and returns a numeric seed for that calendar day.
const seedFromDate = (date) => {
  if (typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    const [y, m, d] = date.split('-').map(Number);
    return y * 10000 + m * 100 + d;
  }
  const d = date instanceof Date ? date : new Date(date);
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
};

/** Returns the available 30-minute dinner slots (17:00 to 23:30) for the given date. */
export const fetchAPI = (date) => {
  const random = seededRandom(seedFromDate(date));
  const result = [];
  SLOTS.forEach((slot) => {
    if (random() < 0.5) result.push(slot);
  });
  // Always offer at least one time so the form stays usable.
  return result.length > 0 ? result : [SLOTS[0]];
};

/** Pretends to save a booking. Returns true when the payload is valid. */
export const submitAPI = (formData) => {
  if (!formData || typeof formData !== 'object') return false;
  const { name, date, time, guests, occasion } = formData;
  const guestCount = Number(guests);
  return Boolean(
    typeof name === 'string' && name.trim().length >= 2 &&
      date && time && occasion &&
      Number.isInteger(guestCount) && guestCount >= 1 && guestCount <= 10
  );
};
