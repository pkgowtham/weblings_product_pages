'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import { useBookSlotStyles } from "./bookSlotStyle";
import {
  ALL_DAILY_SLOTS,
  BOOKINGS_CHANNEL_NAME,
  BOOKINGS_STORAGE_KEY,
  MAX_BOOKING_DAYS,
  SlotBooking,
  addDaysToDateKey,
  formatDisplayDate,
  getFirstSelectableDateKey,
  isPastSlotForDate,
  isSelectableDateKey,
  loadBookedSlots,
  parseDateKey,
  saveSlotBooking,
  toDateKey,
} from "./slotUtils";
import {
  COUNTRY_CODES,
  DEFAULT_COUNTRY_ISO,
  getCountryByIso,
  validatePhoneForCountry,
} from "./countryCodes";

const EMAIL_REGEX = /^[a-zA-Z0-9]+([._%+-][a-zA-Z0-9]+)*@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/;
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export interface BookSlotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBooked: (booking: SlotBooking) => void;
}

type FieldErrors = {
  slot?: boolean;
  name?: boolean;
  email?: boolean;
  phone?: boolean;
};

export const BookSlotModal: React.FC<BookSlotModalProps> = ({
  isOpen,
  onClose,
  onBooked,
}) => {
  const classes = useBookSlotStyles();

  const [todayKey, setTodayKey] = useState<string>("");
  const [maxDateKey, setMaxDateKey] = useState<string>("");
  const [currentTime, setCurrentTime] = useState<Date>(() => new Date());
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [calendarMonth, setCalendarMonth] = useState<{ year: number; month: number }>({
    year: 2026,
    month: 0,
  });

  const [bookings, setBookings] = useState<SlotBooking[]>([]);
  const [selectedSlotId, setSelectedSlotId] = useState<string>("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryIso, setCountryIso] = useState<string>(DEFAULT_COUNTRY_ISO);
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [dropdownPos, setDropdownPos] = useState<{
    left: number;
    width: number;
    top?: number;
    bottom?: number;
  } | null>(null);
  const [phone, setPhone] = useState("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const phoneGroupRef = useRef<HTMLDivElement | null>(null);
  const countryDropdownRef = useRef<HTMLDivElement | null>(null);
  const countrySearchInputRef = useRef<HTMLInputElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);

  const selectedCountry = useMemo(
    () => getCountryByIso(countryIso),
    [countryIso]
  );

  const filteredCountries = useMemo(() => {
    const query = countrySearch.trim().toLowerCase();
    if (!query) return COUNTRY_CODES;
    return COUNTRY_CODES.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.dialCode.includes(query) ||
        c.iso.toLowerCase().includes(query)
    );
  }, [countrySearch]);

  const updateDropdownPosition = useCallback(() => {
    if (!phoneGroupRef.current) return;
    const rect = phoneGroupRef.current.getBoundingClientRect();
    const dropdownWidth = Math.max(rect.width, 250);
    const maxLeft = Math.max(12, window.innerWidth - dropdownWidth - 12);
    const left = Math.min(rect.left, maxLeft);
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const estimatedHeight = 256;

    if (spaceBelow >= estimatedHeight || spaceBelow >= spaceAbove) {
      setDropdownPos({ left, width: dropdownWidth, top: rect.bottom + 6 });
    } else {
      setDropdownPos({
        left,
        width: dropdownWidth,
        bottom: window.innerHeight - rect.top + 6,
      });
    }
  }, []);

  // Initialize date & load persisted bookings whenever modal opens
  useEffect(() => {
    if (!isOpen) return;

    const now = new Date();
    const today = toDateKey(now);
    const maxDate = addDaysToDateKey(now, MAX_BOOKING_DAYS);
    const initialDate = getFirstSelectableDateKey(now);
    const initialParsed = parseDateKey(initialDate);

    setTodayKey(today);
    setMaxDateKey(maxDate);
    setCurrentTime(now);
    setSelectedDate(initialDate);
    setCalendarMonth({
      year: initialParsed.getFullYear(),
      month: initialParsed.getMonth(),
    });
    setBookings(loadBookedSlots());
    setSelectedSlotId("");
    setName("");
    setEmail("");
    setCountryIso(DEFAULT_COUNTRY_ISO);
    setIsCountryOpen(false);
    setCountrySearch("");
    setPhone("");
    setErrorMsg("");
    setFieldErrors({});
  }, [isOpen]);

  // Position, focus search, and handle outside click / resize for custom country dropdown
  useEffect(() => {
    if (!isCountryOpen) return;

    updateDropdownPosition();
    const focusTimer = window.setTimeout(() => {
      countrySearchInputRef.current?.focus();
    }, 0);

    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        phoneGroupRef.current?.contains(target) ||
        countryDropdownRef.current?.contains(target)
      ) {
        return;
      }
      setIsCountryOpen(false);
      setCountrySearch("");
    };

    const handleReposition = () => updateDropdownPosition();

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("resize", handleReposition);
    window.addEventListener("scroll", handleReposition, true);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("resize", handleReposition);
      window.removeEventListener("scroll", handleReposition, true);
    };
  }, [isCountryOpen, updateDropdownPosition]);

  // Keep current time updated every 30s while modal is open so past slots disable automatically
  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setInterval(() => {
      setCurrentTime(new Date());
    }, 30000);

    return () => window.clearInterval(timer);
  }, [isOpen]);

  // Keep booked slots synchronized across tabs/users in real time
  useEffect(() => {
    if (!isOpen) return;

    const syncBookings = () => {
      const latest = loadBookedSlots();
      setBookings(latest);
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === BOOKINGS_STORAGE_KEY) {
        syncBookings();
      }
    };

    window.addEventListener("storage", handleStorage);

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== "undefined") {
      try {
        channel = new BroadcastChannel(BOOKINGS_CHANNEL_NAME);
        channel.onmessage = () => syncBookings();
      } catch {
        channel = null;
      }
    }

    return () => {
      window.removeEventListener("storage", handleStorage);
      if (channel) {
        channel.close();
      }
    };
  }, [isOpen]);

  // Escape key & body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isCountryOpen) {
          setIsCountryOpen(false);
          setCountrySearch("");
          return;
        }
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isCountryOpen, onClose]);

  const bookedIdsForSelectedDate = useMemo(() => {
    const set = new Set<string>();
    for (const b of bookings) {
      if (b.date === selectedDate) {
        set.add(b.slotId);
      }
    }
    return set;
  }, [bookings, selectedDate]);

  // Filter out booked slots completely so booked slots are never shown
  const visibleSlots = useMemo(() => {
    return ALL_DAILY_SLOTS.filter((slot) => !bookedIdsForSelectedDate.has(slot.id));
  }, [bookedIdsForSelectedDate]);

  // Selectable slots (excluding both booked slots and past times on today's date)
  const availableSlots = useMemo(() => {
    return visibleSlots.filter(
      (slot) => !isPastSlotForDate(selectedDate, slot.startMinutes, currentTime)
    );
  }, [visibleSlots, selectedDate, currentTime]);

  // Clear selected slot if it becomes booked or passes the current time while modal is open
  useEffect(() => {
    if (
      selectedSlotId &&
      (bookedIdsForSelectedDate.has(selectedSlotId) ||
        !availableSlots.some((slot) => slot.id === selectedSlotId))
    ) {
      setSelectedSlotId("");
    }
  }, [selectedSlotId, bookedIdsForSelectedDate, availableSlots]);

  const morningSlots = useMemo(
    () => visibleSlots.filter((s) => s.period === "morning"),
    [visibleSlots]
  );

  const afternoonSlots = useMemo(
    () => visibleSlots.filter((s) => s.period === "afternoon"),
    [visibleSlots]
  );

  const selectedSlotObj = useMemo(
    () => availableSlots.find((s) => s.id === selectedSlotId) || null,
    [availableSlots, selectedSlotId]
  );

  // Calendar grid generation
  const calendarDays = useMemo(() => {
    const { year, month } = calendarMonth;
    const firstDayOfWeek = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<{ day: number; dateKey: string } | null> = [];
    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      cells.push({
        day,
        dateKey: toDateKey(new Date(year, month, day)),
      });
    }
    return cells;
  }, [calendarMonth]);

  const currentMonthTitle = useMemo(() => {
    const d = new Date(calendarMonth.year, calendarMonth.month, 1);
    return d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }, [calendarMonth]);

  const isPrevMonthDisabled = useMemo(() => {
    if (!todayKey) return false;
    const todayDate = parseDateKey(todayKey);
    return (
      calendarMonth.year < todayDate.getFullYear() ||
      (calendarMonth.year === todayDate.getFullYear() &&
        calendarMonth.month <= todayDate.getMonth())
    );
  }, [calendarMonth, todayKey]);

  const isNextMonthDisabled = useMemo(() => {
    if (!maxDateKey) return false;
    const maxDate = parseDateKey(maxDateKey);
    return (
      calendarMonth.year > maxDate.getFullYear() ||
      (calendarMonth.year === maxDate.getFullYear() &&
        calendarMonth.month >= maxDate.getMonth())
    );
  }, [calendarMonth, maxDateKey]);

  const handlePrevMonth = () => {
    if (isPrevMonthDisabled) return;
    setCalendarMonth((prev) =>
      prev.month === 0
        ? { year: prev.year - 1, month: 11 }
        : { year: prev.year, month: prev.month - 1 }
    );
  };

  const handleNextMonth = () => {
    if (isNextMonthDisabled) return;
    setCalendarMonth((prev) =>
      prev.month === 11
        ? { year: prev.year + 1, month: 0 }
        : { year: prev.year, month: prev.month + 1 }
    );
  };

  const handleSelectDate = (dateKey: string) => {
    if (!isSelectableDateKey(dateKey, todayKey, maxDateKey)) return;
    setSelectedDate(dateKey);
    setSelectedSlotId("");
    setErrorMsg("");
    setFieldErrors((prev) => ({ ...prev, slot: false }));
  };

  const handleDone = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    const nextErrors: FieldErrors = {};

    const now = new Date();
    setCurrentTime(now);

    if (
      !selectedDate ||
      !isSelectableDateKey(selectedDate, todayKey, maxDateKey, now) ||
      !selectedSlotObj ||
      isPastSlotForDate(selectedDate, selectedSlotObj.startMinutes, now)
    ) {
      nextErrors.slot = true;
      setFieldErrors(nextErrors);
      setErrorMsg(
        "Please choose a valid weekday within 40 days and an upcoming 15-minute time slot."
      );
      return;
    }

    if (!trimmedName) {
      nextErrors.name = true;
      setFieldErrors(nextErrors);
      setErrorMsg("Please enter your full name.");
      return;
    }

    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = true;
      setFieldErrors(nextErrors);
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    const phoneValidation = validatePhoneForCountry(trimmedPhone, selectedCountry);
    if (!phoneValidation.valid) {
      nextErrors.phone = true;
      setFieldErrors(nextErrors);
      setErrorMsg(
        phoneValidation.error || "Please enter a valid phone number."
      );
      return;
    }

    const booking: SlotBooking = {
      date: selectedDate,
      slotId: selectedSlotObj.id,
      slotLabel: selectedSlotObj.rangeLabel,
      name: trimmedName,
      email: trimmedEmail,
      phone: `${selectedCountry.dialCode} ${phoneValidation.digits}`,
      bookedAt: new Date().toISOString(),
    };

    const result = saveSlotBooking(booking);
    setBookings(result.bookings);

    if ("reason" in result) {
      setSelectedSlotId("");
      setFieldErrors({ slot: true });
      setErrorMsg(result.reason);
      return;
    }

    onBooked(booking);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className={classes.backdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-slot-modal-title"
    >
      <form
        className={classes.modalCard}
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleDone}
        noValidate
      >
        {/* Header */}
        <div className={classes.modalHeader}>
          <div className={classes.eyebrow}>15-Min Clarification Call</div>
          <h2 id="book-slot-modal-title" className={classes.modalTitle}>
            Book Your Slot
          </h2>
          <p className={classes.modalSubtitle}>
            Need clarity on our guarantees, security, or onboarding? Pick a 15-minute slot and our
            team will connect with you to answer your questions.
          </p>

          <button
            type="button"
            className={classes.closeBtn}
            onClick={onClose}
            aria-label="Close booking modal"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className={classes.modalBody}>
          {/* Column 1: Date Picker */}
          <div className={classes.sectionColumn}>
            <div className={classes.sectionHeader}>
              <h3 className={classes.sectionTitle}>
                <span className={classes.stepBadge}>1</span>
                Choose Date
              </h3>
            </div>

            <div className={classes.datePickerCard}>
              <div>
                <div className={classes.selectedDatePreview}>
                  <span>{selectedDate ? formatDisplayDate(selectedDate) : "Select a date"}</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>

                <div className={classes.calendarHeader}>
                  <span className={classes.calendarMonthLabel}>{currentMonthTitle}</span>
                  <div className={classes.calendarNavGroup}>
                    <button
                      type="button"
                      className={classes.calendarNavBtn}
                      onClick={handlePrevMonth}
                      disabled={isPrevMonthDisabled}
                      aria-label="Previous month"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className={classes.calendarNavBtn}
                      onClick={handleNextMonth}
                      disabled={isNextMonthDisabled}
                      aria-label="Next month"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className={classes.weekdayRow}>
                  {WEEKDAYS.map((day) => (
                    <div key={day} className={classes.weekdayCell}>
                      {day}
                    </div>
                  ))}
                </div>

                <div className={classes.calendarGrid} role="grid" aria-label="Date picker">
                  {calendarDays.map((cell, idx) => {
                    if (!cell) {
                      return <div key={`empty-${idx}`} className={classes.dayCellEmpty} />;
                    }
                    const isSelectable = isSelectableDateKey(
                      cell.dateKey,
                      todayKey,
                      maxDateKey,
                      currentTime
                    );
                    const isToday = cell.dateKey === todayKey;
                    const isSelected = cell.dateKey === selectedDate;

                    return (
                      <button
                        key={cell.dateKey}
                        type="button"
                        disabled={!isSelectable}
                        onClick={() => handleSelectDate(cell.dateKey)}
                        className={clsx(
                          classes.dayCell,
                          isToday && classes.dayCellToday,
                          isSelected && classes.dayCellSelected
                        )}
                        aria-label={formatDisplayDate(cell.dateKey)}
                        aria-pressed={isSelected}
                      >
                        {cell.day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={classes.dateRuleNote}>
                Weekdays only (Mon–Fri) • Up to {MAX_BOOKING_DAYS} days ahead
              </div>
            </div>
          </div>

          {/* Column 2: Time Slots */}
          <div className={classes.sectionColumn}>
            <div className={classes.sectionHeader}>
              <h3 className={classes.sectionTitle}>
                <span className={classes.stepBadge}>2</span>
                Choose Your Slot
              </h3>
              <span className={classes.slotMetaBadge}>
                {availableSlots.length} available
              </span>
            </div>

            <div className={classes.slotsCard}>
              <div className={classes.lunchNote}>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>
                  15-min slots (9:30 AM – 6:00 PM) • 1:30 PM – 2:30 PM lunch break excluded
                </span>
              </div>

              {visibleSlots.length === 0 ? (
                <div className={classes.emptySlotsBox}>
                  All slots for <strong>{formatDisplayDate(selectedDate)}</strong> are booked.
                  Please choose another date from the calendar.
                </div>
              ) : (
                <>
                  {morningSlots.length > 0 && (
                    <div className={classes.slotPeriodGroup}>
                      <div className={classes.slotPeriodLabel}>
                        Morning (9:30 AM – 1:30 PM)
                      </div>
                      <div className={classes.slotsGrid}>
                        {morningSlots.map((slot) => {
                          const isPastTime = isPastSlotForDate(
                            selectedDate,
                            slot.startMinutes,
                            currentTime
                          );
                          const isSelected = !isPastTime && slot.id === selectedSlotId;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              disabled={isPastTime}
                              onClick={() => {
                                if (isPastTime) return;
                                setSelectedSlotId(slot.id);
                                setErrorMsg("");
                                setFieldErrors((prev) => ({ ...prev, slot: false }));
                              }}
                              className={clsx(
                                classes.slotButton,
                                isSelected && classes.slotButtonSelected
                              )}
                              title={isPastTime ? "Past time slot unavailable" : slot.rangeLabel}
                              aria-pressed={isSelected}
                            >
                              {slot.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {afternoonSlots.length > 0 && (
                    <div className={classes.slotPeriodGroup}>
                      <div className={classes.slotPeriodLabel}>
                        Afternoon (2:30 PM – 6:00 PM)
                      </div>
                      <div className={classes.slotsGrid}>
                        {afternoonSlots.map((slot) => {
                          const isPastTime = isPastSlotForDate(
                            selectedDate,
                            slot.startMinutes,
                            currentTime
                          );
                          const isSelected = !isPastTime && slot.id === selectedSlotId;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              disabled={isPastTime}
                              onClick={() => {
                                if (isPastTime) return;
                                setSelectedSlotId(slot.id);
                                setErrorMsg("");
                                setFieldErrors((prev) => ({ ...prev, slot: false }));
                              }}
                              className={clsx(
                                classes.slotButton,
                                isSelected && classes.slotButtonSelected
                              )}
                              title={isPastTime ? "Past time slot unavailable" : slot.rangeLabel}
                              aria-pressed={isSelected}
                            >
                              {slot.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Column 3: Contact Details (vertical stack) */}
          <div className={clsx(classes.sectionColumn, classes.contactColumnSpan)}>
            <div className={classes.sectionHeader}>
              <h3 className={classes.sectionTitle}>
                <span className={classes.stepBadge}>3</span>
                Contact Details
              </h3>
            </div>

            <div className={classes.contactCard}>
              <div className={classes.contactFieldsStack}>
                <div className={classes.fieldGroup}>
                  <label htmlFor="slot-booking-name" className={classes.fieldLabel}>
                    Name<span className={classes.requiredMark}>*</span>
                  </label>
                  <input
                    id="slot-booking-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrorMsg("");
                      setFieldErrors((prev) => ({ ...prev, name: false }));
                    }}
                    placeholder="Your full name"
                    className={clsx(
                      classes.fieldInput,
                      fieldErrors.name && classes.fieldInputError
                    )}
                    autoComplete="name"
                  />
                </div>

                <div className={classes.fieldGroup}>
                  <label htmlFor="slot-booking-email" className={classes.fieldLabel}>
                    Email<span className={classes.requiredMark}>*</span>
                  </label>
                  <input
                    id="slot-booking-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrorMsg("");
                      setFieldErrors((prev) => ({ ...prev, email: false }));
                    }}
                    placeholder="you@company.com"
                    className={clsx(
                      classes.fieldInput,
                      fieldErrors.email && classes.fieldInputError
                    )}
                    autoComplete="email"
                  />
                </div>

                <div className={classes.fieldGroup}>
                  <label htmlFor="slot-booking-phone" className={classes.fieldLabel}>
                    Phone Number<span className={classes.requiredMark}>*</span>
                  </label>
                  <div
                    ref={phoneGroupRef}
                    className={clsx(
                      classes.phoneInputGroup,
                      fieldErrors.phone && classes.phoneInputGroupError
                    )}
                  >
                    <button
                      id="slot-booking-country-code"
                      type="button"
                      aria-label={`Country code: ${selectedCountry.name} ${selectedCountry.dialCode}`}
                      aria-haspopup="listbox"
                      aria-expanded={isCountryOpen}
                      onClick={() => {
                        setIsCountryOpen((prev) => !prev);
                        setCountrySearch("");
                      }}
                      className={clsx(
                        classes.countrySelectWrap,
                        isCountryOpen && classes.countrySelectWrapOpen
                      )}
                    >
                      <span className={classes.countrySelectDisplay}>
                        <span>{selectedCountry.flag}</span>
                        <span>{selectedCountry.dialCode}</span>
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={clsx(
                            classes.countrySelectChevron,
                            isCountryOpen && classes.countrySelectChevronOpen
                          )}
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </span>
                    </button>
                    <input
                      ref={phoneInputRef}
                      id="slot-booking-phone"
                      type="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => {
                        const sanitized = e.target.value.replace(/[^\d\s\-()]/g, "");
                        setPhone(sanitized);
                        setErrorMsg("");
                        setFieldErrors((prev) => ({ ...prev, phone: false }));
                      }}
                      placeholder={selectedCountry.placeholder}
                      className={classes.phoneNumberInput}
                      autoComplete="tel-national"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className={classes.errorBanner} role="alert">
                    {errorMsg}
                  </div>
                )}
              </div>

              <div className={classes.contactHint}>
                We&apos;ll use these details to confirm your 15-minute slot and connect with you on time.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={classes.modalFooter}>
          <div className={classes.selectionSummary}>
            {selectedDate && selectedSlotObj ? (
              <>
                Selected: <strong>{formatDisplayDate(selectedDate)}</strong> •{" "}
                <strong>{selectedSlotObj.rangeLabel}</strong>
              </>
            ) : (
              "Pick a date and 15-minute slot to continue"
            )}
          </div>

          <div className={classes.footerButtons}>
            <button
              type="button"
              id="book-slot-cancel-btn"
              className={classes.cancelButton}
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              id="book-slot-done-btn"
              className={classes.doneButton}
            >
              Done
            </button>
          </div>
        </div>
      </form>

      {isCountryOpen &&
        dropdownPos &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={countryDropdownRef}
            className={classes.countryDropdownPortal}
            style={{
              left: dropdownPos.left,
              width: dropdownPos.width,
              top: dropdownPos.top,
              bottom: dropdownPos.bottom,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={classes.countrySearchWrap}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={classes.countrySearchIcon}
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={countrySearchInputRef}
                type="text"
                value={countrySearch}
                onChange={(e) => setCountrySearch(e.target.value)}
                placeholder="Search country or code..."
                className={classes.countrySearchInput}
                aria-label="Search country or dial code"
              />
            </div>

            <div className={classes.countryList} role="listbox" aria-label="Country codes">
              {filteredCountries.length === 0 ? (
                <div className={classes.countryEmptyState}>No matching countries</div>
              ) : (
                filteredCountries.map((country) => {
                  const isSelected = country.iso === countryIso;
                  return (
                    <button
                      key={country.iso}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        setCountryIso(country.iso);
                        setIsCountryOpen(false);
                        setCountrySearch("");
                        setErrorMsg("");
                        setFieldErrors((prev) => ({ ...prev, phone: false }));
                        phoneInputRef.current?.focus();
                      }}
                      className={clsx(
                        classes.countryOption,
                        isSelected && classes.countryOptionSelected
                      )}
                    >
                      <span className={classes.countryOptionLeft}>
                        <span className={classes.countryOptionFlag}>{country.flag}</span>
                        <span className={classes.countryOptionName}>{country.name}</span>
                      </span>
                      <span className={classes.countryOptionRight}>
                        <span
                          className={clsx(
                            classes.countryOptionDial,
                            isSelected && classes.countryOptionDialSelected
                          )}
                        >
                          {country.dialCode}
                        </span>
                        {isSelected && (
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={classes.countryOptionCheck}
                            aria-hidden="true"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        )}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default BookSlotModal;
