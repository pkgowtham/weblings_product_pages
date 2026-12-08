export interface TimeSlot {
  /** 24-hour start time key, e.g. "09:30" */
  id: string;
  /** Minutes from midnight for the slot start, e.g. 570 for 9:30 AM */
  startMinutes: number;
  /** Short display label, e.g. "9:30 AM" */
  label: string;
  /** Full range label, e.g. "9:30 AM – 9:45 AM" */
  rangeLabel: string;
  /** Morning (before lunch) or Afternoon (after lunch) */
  period: "morning" | "afternoon";
}

export interface SlotBooking {
  date: string; // YYYY-MM-DD
  slotId: string; // HH:mm
  slotLabel: string;
  name: string;
  email: string;
  phone: string;
  bookedAt: string; // ISO string
}

const START_MINUTES = 9 * 60 + 30; // 9:30 AM
const END_MINUTES = 18 * 60; // 6:00 PM
const BREAK_START_MINUTES = 13 * 60 + 30; // 1:30 PM lunch break start
const BREAK_END_MINUTES = 14 * 60 + 30; // 2:30 PM lunch break end
const SLOT_DURATION_MINUTES = 15;
export const MAX_BOOKING_DAYS = 40;

export const BOOKINGS_STORAGE_KEY = "weblings_agreement_slot_bookings_v1";
export const BOOKINGS_CHANNEL_NAME = "weblings_agreement_slot_bookings";

/** Formats minutes from midnight into a 12-hour label like "9:30 AM". */
function formatMinutesTo12Hour(totalMinutes: number): string {
  const hours24 = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const suffix = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const minsStr = mins.toString().padStart(2, "0");
  return `${hours12}:${minsStr} ${suffix}`;
}

/** Formats minutes from midnight into a 24-hour key like "09:30". */
function formatMinutesTo24Hour(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60)
    .toString()
    .padStart(2, "0");
  const mins = (totalMinutes % 60).toString().padStart(2, "0");
  return `${hours}:${mins}`;
}

/**
 * Generates all 15-minute slots from 9:30 AM to 6:00 PM,
 * excluding the 1:30 PM – 2:30 PM lunch break.
 */
export function generateDailySlots(): TimeSlot[] {
  const slots: TimeSlot[] = [];

  for (
    let start = START_MINUTES;
    start + SLOT_DURATION_MINUTES <= END_MINUTES;
    start += SLOT_DURATION_MINUTES
  ) {
    // Skip 1:30 PM – 2:30 PM lunch break
    if (start >= BREAK_START_MINUTES && start < BREAK_END_MINUTES) {
      continue;
    }

    const end = start + SLOT_DURATION_MINUTES;
    const startLabel = formatMinutesTo12Hour(start);
    const endLabel = formatMinutesTo12Hour(end);

    slots.push({
      id: formatMinutesTo24Hour(start),
      startMinutes: start,
      label: startLabel,
      rangeLabel: `${startLabel} – ${endLabel}`,
      period: start < BREAK_START_MINUTES ? "morning" : "afternoon",
    });
  }

  return slots;
}

export const ALL_DAILY_SLOTS: TimeSlot[] = generateDailySlots();

/** Formats a Date object as local YYYY-MM-DD. */
export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = (date.getMonth() + 1).toString().padStart(2, "0");
  const d = date.getDate().toString().padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Parses a YYYY-MM-DD key into a local Date (midnight). */
export function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

/** Returns YYYY-MM-DD for `days` calendar days after `baseDate`. */
export function addDaysToDateKey(baseDate: Date, days: number): string {
  const next = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + days);
  return toDateKey(next);
}

/** Returns true if YYYY-MM-DD falls on Saturday (6) or Sunday (0). */
export function isWeekendDateKey(dateKey: string): boolean {
  const day = parseDateKey(dateKey).getDay();
  return day === 0 || day === 6;
}

/** Returns true if a slot's start time has already passed on `dateKey` relative to `now`. */
export function isPastSlotForDate(
  dateKey: string,
  slotStartMinutes: number,
  now: Date = new Date()
): boolean {
  if (!dateKey) return false;
  const currentDayKey = toDateKey(now);
  if (dateKey < currentDayKey) return true;
  if (dateKey > currentDayKey) return false;
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  return slotStartMinutes <= nowMinutes;
}

/** Returns true if `dateKey` is today and all daily slots have already started/passed. */
export function hasRemainingSlotsForDate(dateKey: string, now: Date = new Date()): boolean {
  return ALL_DAILY_SLOTS.some((slot) => !isPastSlotForDate(dateKey, slot.startMinutes, now));
}

/** Returns true if dateKey is within [todayKey, maxDateKey], not a weekend, and not fully in the past. */
export function isSelectableDateKey(
  dateKey: string,
  todayKey: string,
  maxDateKey: string,
  now: Date = new Date()
): boolean {
  if (!dateKey || !todayKey || !maxDateKey) return false;
  if (dateKey < todayKey || dateKey > maxDateKey) return false;
  if (isWeekendDateKey(dateKey)) return false;
  if (dateKey === todayKey && !hasRemainingSlotsForDate(dateKey, now)) return false;
  return true;
}

/** Finds the first selectable weekday on or after `baseDate` within `MAX_BOOKING_DAYS`. */
export function getFirstSelectableDateKey(baseDate: Date): string {
  const todayKey = toDateKey(baseDate);
  for (let offset = 0; offset <= MAX_BOOKING_DAYS; offset++) {
    const candidate = addDaysToDateKey(baseDate, offset);
    if (isWeekendDateKey(candidate)) continue;
    if (candidate === todayKey && !hasRemainingSlotsForDate(candidate, baseDate)) continue;
    return candidate;
  }
  return todayKey;
}

/** Formats YYYY-MM-DD for display, e.g. "Mon, Dec 7, 2026". */
export function formatDisplayDate(dateKey: string): string {
  if (!dateKey) return "";
  const date = parseDateKey(dateKey);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** Reads persisted bookings safely from localStorage. */
export function loadBookedSlots(): SlotBooking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SlotBooking =>
        Boolean(item && typeof item.date === "string" && typeof item.slotId === "string")
    );
  } catch {
    return [];
  }
}

/**
 * Attempts to persist a new booking in localStorage.
 * Returns { ok: false, reason } if the slot was already booked.
 */
export function saveSlotBooking(
  booking: SlotBooking
): { ok: true; bookings: SlotBooking[] } | { ok: false; bookings: SlotBooking[]; reason: string } {
  const current = loadBookedSlots();
  const alreadyBooked = current.some(
    (b) => b.date === booking.date && b.slotId === booking.slotId
  );

  if (alreadyBooked) {
    return {
      ok: false,
      bookings: current,
      reason: "This slot was just booked by another user. Please choose a different slot.",
    };
  }

  const next = [...current, booking];
  if (typeof window !== "undefined") {
    window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(next));
    if (typeof BroadcastChannel !== "undefined") {
      try {
        const channel = new BroadcastChannel(BOOKINGS_CHANNEL_NAME);
        channel.postMessage({ type: "BOOKINGS_UPDATED", bookings: next });
        channel.close();
      } catch {
        // Ignore BroadcastChannel errors on restricted contexts
      }
    }
  }

  return { ok: true, bookings: next };
}
