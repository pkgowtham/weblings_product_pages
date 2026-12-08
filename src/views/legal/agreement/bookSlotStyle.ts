import { createUseStyles } from "react-jss";
import { Theme } from "../../../theme/themeType";

export const useBookSlotStyles = createUseStyles((theme: Theme) => ({
  "@keyframes fadeIn": {
    "0%": { opacity: 0 },
    "100%": { opacity: 1 },
  },
  "@keyframes modalPop": {
    "0%": {
      opacity: 0,
      transform: "scale(0.95) translateY(14px)",
    },
    "100%": {
      opacity: 1,
      transform: "scale(1) translateY(0)",
    },
  },

  backdrop: {
    position: "fixed",
    inset: 0,
    zIndex: 99998,
    backgroundColor: "rgba(15, 23, 42, 0.65)",
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(8px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "16px",
    boxSizing: "border-box",
    animation: "$fadeIn 0.2s ease-out forwards",
    fontFamily: "'Open Sans', sans-serif",
    "@media (max-width: 640px)": {
      padding: "10px",
    },
  },

  modalCard: {
    position: "relative",
    backgroundColor: "#FFFFFF",
    borderRadius: "22px",
    border: `1px solid ${theme.light.brand.border.light || "#D6E8FA"}`,
    boxShadow: "0 25px 60px -15px rgba(15, 23, 42, 0.35)",
    width: "100%",
    maxWidth: "1040px",
    maxHeight: "92vh",
    display: "flex",
    flexDirection: "column" as const,
    overflow: "hidden",
    boxSizing: "border-box",
    animation: "$modalPop 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards",
    "@media (max-width: 640px)": {
      maxHeight: "94dvh",
      borderRadius: "16px",
    },
  },

  modalHeader: {
    position: "relative",
    flexShrink: 0,
    padding: "18px 56px 14px 24px",
    borderBottom: "1px solid rgba(0, 114, 196, 0.1)",
    background: `linear-gradient(180deg, ${theme.light.brand.surface.lighter || "#F0F6FE"} 0%, #FFFFFF 100%)`,
    "@media (max-width: 640px)": {
      padding: "16px 48px 12px 16px",
    },
  },

  eyebrow: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "4px 12px",
    borderRadius: "999px",
    backgroundColor: "#EBF4FD",
    border: `1px solid ${theme.light.brand.border.light || "#B0D6FF"}`,
    color: theme.light.brand.surface.darker || "#004B82",
    fontSize: "0.7rem",
    fontWeight: 800,
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
    marginBottom: "6px",
  },

  modalTitle: {
    margin: "0 0 4px 0",
    fontSize: "1.3rem",
    fontWeight: 800,
    color: theme.light.brand.surface.darker || "#00325A",
    letterSpacing: "-0.015em",
    lineHeight: 1.25,
    "@media (max-width: 640px)": {
      fontSize: "1.15rem",
    },
  },

  modalSubtitle: {
    margin: 0,
    fontSize: "0.84rem",
    color: theme.light.neutral.onSurface.medium || "#5E718D",
    lineHeight: 1.45,
    "@media (max-width: 640px)": {
      fontSize: "0.8rem",
    },
  },

  closeBtn: {
    position: "absolute",
    top: "18px",
    right: "18px",
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    backgroundColor: "#F1F5F9",
    border: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#64748B",
    zIndex: 10,
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "#E2E8F0",
      color: "#0F172A",
    },
    "@media (max-width: 640px)": {
      top: "14px",
      right: "14px",
      width: "32px",
      height: "32px",
    },
  },

  modalBody: {
    padding: "20px 24px",
    overflowY: "auto" as const,
    WebkitOverflowScrolling: "touch",
    flex: 1,
    display: "grid",
    gridTemplateColumns: "296px minmax(0, 1fr) 268px",
    gap: "18px",
    alignItems: "stretch",
    "@media (max-width: 980px)": {
      gridTemplateColumns: "290px minmax(0, 1fr)",
      gap: "18px",
    },
    "@media (max-width: 680px)": {
      gridTemplateColumns: "1fr",
      padding: "16px",
      gap: "16px",
      alignItems: "start",
    },
  },

  sectionColumn: {
    display: "flex",
    flexDirection: "column" as const,
    minWidth: 0,
  },

  contactColumnSpan: {
    "@media (max-width: 980px)": {
      gridColumn: "1 / -1",
    },
  },

  sectionHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
    marginBottom: "10px",
    minHeight: "24px",
  },

  sectionTitle: {
    margin: 0,
    fontSize: "0.88rem",
    fontWeight: 800,
    color: theme.light.brand.surface.darker || "#00325A",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },

  stepBadge: {
    width: "22px",
    height: "22px",
    borderRadius: "50%",
    backgroundColor: theme.light.brand.surface.medium || "#0072C4",
    color: "#FFFFFF",
    fontSize: "0.72rem",
    fontWeight: 800,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },

  // ─── Date Picker Card ───
  datePickerCard: {
    flex: 1,
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "space-between",
    border: `1px solid ${theme.light.brand.border.light || "#D6E8FA"}`,
    borderRadius: "14px",
    padding: "14px",
    backgroundColor: "#FAFDFE",
    boxSizing: "border-box" as const,
  },

  selectedDatePreview: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "9px 12px",
    borderRadius: "10px",
    backgroundColor: "#EBF4FD",
    border: `1px solid ${theme.light.brand.border.light || "#B0D6FF"}`,
    color: theme.light.brand.surface.darker || "#00325A",
    fontSize: "0.84rem",
    fontWeight: 700,
    marginBottom: "12px",
  },

  calendarHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "10px",
  },

  calendarMonthLabel: {
    fontSize: "0.88rem",
    fontWeight: 700,
    color: "#0F172A",
  },

  calendarNavGroup: {
    display: "flex",
    gap: "6px",
  },

  calendarNavBtn: {
    width: "28px",
    height: "28px",
    borderRadius: "8px",
    border: "1px solid #E2E8F0",
    backgroundColor: "#FFFFFF",
    color: "#334155",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "all 0.15s ease",
    "&:hover:not(:disabled)": {
      borderColor: theme.light.brand.surface.medium || "#0072C4",
      color: theme.light.brand.surface.medium || "#0072C4",
      backgroundColor: "#F0F6FE",
    },
    "&:disabled": {
      opacity: 0.35,
      cursor: "not-allowed",
    },
  },

  weekdayRow: {
    display: "grid",
    gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
    gap: "2px",
    marginBottom: "6px",
  },

  weekdayCell: {
    textAlign: "center" as const,
    fontSize: "0.7rem",
    fontWeight: 700,
    color: "#64748B",
    padding: "4px 0",
  },

  calendarGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
    gap: "4px",
  },

  dayCellEmpty: {
    height: "34px",
  },

  dayCell: {
    height: "34px",
    width: "100%",
    borderRadius: "8px",
    border: "1px solid transparent",
    backgroundColor: "transparent",
    color: "#1E293B",
    fontSize: "0.8rem",
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative" as const,
    transition: "all 0.15s ease",
    fontFamily: "'Open Sans', sans-serif",
    padding: 0,
    "&:hover:not(:disabled)": {
      backgroundColor: "#EBF4FD",
      color: theme.light.brand.surface.medium || "#0072C4",
    },
    "&:disabled": {
      color: "#CBD5E1",
      cursor: "not-allowed",
    },
    "@media (max-width: 680px)": {
      height: "36px",
    },
  },

  dayCellToday: {
    borderColor: theme.light.brand.border.light || "#93C5FD",
    color: theme.light.brand.surface.medium || "#0072C4",
    fontWeight: 800,
  },

  dayCellSelected: {
    backgroundColor: `${theme.light.brand.surface.medium || "#0072C4"} !important`,
    color: "#FFFFFF !important",
    fontWeight: 700,
    boxShadow: "0 4px 10px rgba(0, 114, 196, 0.25)",
  },

  dateRuleNote: {
    marginTop: "12px",
    paddingTop: "10px",
    borderTop: "1px solid rgba(0, 114, 196, 0.08)",
    fontSize: "0.74rem",
    fontWeight: 600,
    color: "#64748B",
    textAlign: "center" as const,
  },

  // ─── Slots Card ───
  slotsCard: {
    flex: 1,
    display: "flex",
    flexDirection: "column" as const,
    gap: "12px",
    border: "1px solid #E2E8F0",
    borderRadius: "14px",
    padding: "14px",
    backgroundColor: "#FFFFFF",
    boxSizing: "border-box" as const,
  },

  slotMetaBadge: {
    fontSize: "0.73rem",
    fontWeight: 700,
    color: "#0369A1",
    backgroundColor: "#E0F2FE",
    padding: "3px 10px",
    borderRadius: "999px",
    whiteSpace: "nowrap" as const,
  },

  lunchNote: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "8px 11px",
    borderRadius: "10px",
    backgroundColor: "#FFFBEB",
    border: "1px solid #FDE68A",
    color: "#92400E",
    fontSize: "0.76rem",
    fontWeight: 600,
    lineHeight: 1.35,
    "& svg": {
      flexShrink: 0,
    },
  },

  slotPeriodGroup: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "7px",
  },

  slotPeriodLabel: {
    fontSize: "0.72rem",
    fontWeight: 700,
    textTransform: "uppercase" as const,
    letterSpacing: "0.06em",
    color: "#64748B",
  },

  slotsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: "7px",
    "@media (max-width: 1020px) and (min-width: 681px)": {
      gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    },
    "@media (max-width: 520px)": {
      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    },
    "@media (max-width: 360px)": {
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    },
  },

  slotButton: {
    padding: "8px 4px",
    borderRadius: "9px",
    border: "1px solid #CBD5E1",
    backgroundColor: "#FFFFFF",
    color: "#1E293B",
    fontSize: "0.77rem",
    fontWeight: 600,
    cursor: "pointer",
    textAlign: "center" as const,
    whiteSpace: "nowrap" as const,
    transition: "all 0.16s ease",
    fontFamily: "'Open Sans', sans-serif",
    "&:hover:not(:disabled)": {
      borderColor: theme.light.brand.surface.medium || "#0072C4",
      backgroundColor: "#F0F6FE",
      color: theme.light.brand.surface.darker || "#00325A",
    },
    "&:disabled": {
      backgroundColor: "#F8FAFC",
      borderColor: "#E2E8F0",
      color: "#94A3B8",
      cursor: "not-allowed",
      textDecoration: "line-through",
      opacity: 0.7,
    },
    "@media (max-width: 680px)": {
      padding: "10px 6px",
      fontSize: "0.8rem",
    },
  },

  slotButtonSelected: {
    borderColor: theme.light.brand.surface.medium || "#0072C4",
    backgroundColor: theme.light.brand.surface.medium || "#0072C4",
    color: "#FFFFFF",
    fontWeight: 700,
    boxShadow: "0 4px 12px rgba(0, 114, 196, 0.28)",
    "&:hover": {
      backgroundColor: theme.light.brand.surface.dark || "#005ea6",
      color: "#FFFFFF",
    },
  },

  emptySlotsBox: {
    padding: "24px 16px",
    borderRadius: "12px",
    backgroundColor: "#F8FAFC",
    border: "1px dashed #CBD5E1",
    textAlign: "center" as const,
    color: "#475569",
    fontSize: "0.84rem",
    lineHeight: 1.5,
  },

  // ─── Contact Details Card ───
  contactCard: {
    flex: 1,
    border: "1px solid #E2E8F0",
    borderRadius: "14px",
    padding: "14px",
    backgroundColor: "#FFFFFF",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "space-between",
    gap: "12px",
    boxSizing: "border-box" as const,
  },

  contactFieldsStack: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "12px",
  },

  fieldGroup: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "5px",
  },

  fieldLabel: {
    fontSize: "0.78rem",
    fontWeight: 700,
    color: "#334155",
  },

  requiredMark: {
    color: "#DC2626",
    marginLeft: "2px",
  },

  fieldInput: {
    width: "100%",
    height: "40px",
    padding: "0 12px",
    borderRadius: "10px",
    border: "1px solid #CBD5E1",
    backgroundColor: "#FFFFFF",
    color: "#0F172A",
    fontSize: "0.86rem",
    fontFamily: "'Open Sans', sans-serif",
    boxSizing: "border-box" as const,
    outline: "none",
    transition: "border-color 0.15s ease, box-shadow 0.15s ease",
    "&:focus": {
      borderColor: theme.light.brand.surface.medium || "#0072C4",
      boxShadow: "0 0 0 3px rgba(0, 114, 196, 0.12)",
    },
    "&::placeholder": {
      color: "#94A3B8",
    },
    "@media (max-width: 680px)": {
      height: "44px",
      fontSize: "16px",
    },
  },

  fieldInputError: {
    borderColor: "#EF4444",
    "&:focus": {
      borderColor: "#EF4444",
      boxShadow: "0 0 0 3px rgba(239, 68, 68, 0.12)",
    },
  },

  phoneInputGroup: {
    display: "flex",
    alignItems: "center",
    width: "100%",
    height: "40px",
    borderRadius: "10px",
    border: "1px solid #CBD5E1",
    backgroundColor: "#FFFFFF",
    boxSizing: "border-box" as const,
    overflow: "hidden",
    transition: "border-color 0.15s ease, box-shadow 0.15s ease",
    "&:focus-within": {
      borderColor: theme.light.brand.surface.medium || "#0072C4",
      boxShadow: "0 0 0 3px rgba(0, 114, 196, 0.12)",
    },
    "@media (max-width: 680px)": {
      height: "44px",
    },
  },

  phoneInputGroupError: {
    borderColor: "#EF4444",
    "&:focus-within": {
      borderColor: "#EF4444",
      boxShadow: "0 0 0 3px rgba(239, 68, 68, 0.12)",
    },
  },

  countrySelectWrap: {
    position: "relative" as const,
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    height: "100%",
    padding: "0 9px 0 10px",
    border: "none",
    borderRight: "1px solid #E2E8F0",
    backgroundColor: "#F8FAFC",
    cursor: "pointer",
    outline: "none",
    fontFamily: "'Open Sans', sans-serif",
    transition: "background-color 0.15s ease",
    "&:hover": {
      backgroundColor: "#F1F5F9",
    },
    "&:focus-visible": {
      backgroundColor: "#EBF4FD",
    },
  },

  countrySelectWrapOpen: {
    backgroundColor: "#EBF4FD",
  },

  countrySelectDisplay: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    fontSize: "0.82rem",
    fontWeight: 700,
    color: "#1E293B",
    whiteSpace: "nowrap" as const,
    userSelect: "none" as const,
  },

  countrySelectChevron: {
    color: "#64748B",
    flexShrink: 0,
    transition: "transform 0.18s ease",
  },

  countrySelectChevronOpen: {
    transform: "rotate(180deg)",
    color: theme.light.brand.surface.medium || "#0072C4",
  },

  countryDropdownPortal: {
    position: "fixed" as const,
    zIndex: 100000,
    backgroundColor: "#FFFFFF",
    borderRadius: "12px",
    border: `1px solid ${theme.light.brand.border.light || "#D6E8FA"}`,
    boxShadow:
      "0 14px 34px -8px rgba(15, 23, 42, 0.2), 0 4px 12px -2px rgba(0, 114, 196, 0.08)",
    overflow: "hidden",
    boxSizing: "border-box" as const,
    fontFamily: "'Open Sans', sans-serif",
    animation: "$fadeIn 0.14s ease-out forwards",
  },

  countrySearchWrap: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    padding: "8px 10px",
    borderBottom: "1px solid #F1F5F9",
    backgroundColor: "#FAFDFE",
  },

  countrySearchIcon: {
    color: "#94A3B8",
    flexShrink: 0,
  },

  countrySearchInput: {
    width: "100%",
    border: "none",
    outline: "none",
    backgroundColor: "transparent",
    color: "#0F172A",
    fontSize: "0.8rem",
    fontFamily: "'Open Sans', sans-serif",
    padding: 0,
    "&::placeholder": {
      color: "#94A3B8",
    },
  },

  countryList: {
    maxHeight: "204px",
    overflowY: "auto" as const,
    padding: "4px",
    scrollbarWidth: "thin" as const,
    scrollbarColor: "#CBD5E1 transparent",
    "&::-webkit-scrollbar": {
      width: "6px",
    },
    "&::-webkit-scrollbar-track": {
      background: "transparent",
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "#CBD5E1",
      borderRadius: "999px",
      border: "1px solid transparent",
      backgroundClip: "content-box",
    },
    "&::-webkit-scrollbar-thumb:hover": {
      backgroundColor: "#94A3B8",
    },
  },

  countryOption: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px",
    padding: "7px 9px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "transparent",
    color: "#1E293B",
    fontSize: "0.8rem",
    fontWeight: 500,
    cursor: "pointer",
    textAlign: "left" as const,
    fontFamily: "'Open Sans', sans-serif",
    transition: "background-color 0.12s ease, color 0.12s ease",
    "&:hover": {
      backgroundColor: "#F0F6FE",
      color: theme.light.brand.surface.darker || "#00325A",
    },
  },

  countryOptionSelected: {
    backgroundColor: "#EBF4FD",
    color: theme.light.brand.surface.darker || "#00325A",
    fontWeight: 700,
    "&:hover": {
      backgroundColor: "#E0EFFC",
    },
  },

  countryOptionLeft: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    minWidth: 0,
    flex: 1,
  },

  countryOptionFlag: {
    fontSize: "0.95rem",
    lineHeight: 1,
    flexShrink: 0,
  },

  countryOptionName: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap" as const,
  },

  countryOptionRight: {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    flexShrink: 0,
  },

  countryOptionDial: {
    fontSize: "0.76rem",
    fontWeight: 700,
    color: "#64748B",
  },

  countryOptionDialSelected: {
    color: theme.light.brand.surface.medium || "#0072C4",
  },

  countryOptionCheck: {
    color: theme.light.brand.surface.medium || "#0072C4",
    flexShrink: 0,
  },

  countryEmptyState: {
    padding: "16px 12px",
    textAlign: "center" as const,
    fontSize: "0.78rem",
    color: "#94A3B8",
  },

  phoneNumberInput: {
    flex: 1,
    minWidth: 0,
    height: "100%",
    padding: "0 11px",
    border: "none",
    outline: "none",
    backgroundColor: "transparent",
    color: "#0F172A",
    fontSize: "0.86rem",
    fontFamily: "'Open Sans', sans-serif",
    boxSizing: "border-box" as const,
    "&::placeholder": {
      color: "#94A3B8",
    },
    "@media (max-width: 680px)": {
      fontSize: "16px",
    },
  },

  contactHint: {
    marginTop: "auto",
    paddingTop: "10px",
    borderTop: "1px solid #F1F5F9",
    fontSize: "0.74rem",
    color: "#64748B",
    lineHeight: 1.45,
  },

  errorBanner: {
    padding: "10px 12px",
    borderRadius: "10px",
    backgroundColor: "#FEF2F2",
    border: "1px solid #FECACA",
    color: "#B91C1C",
    fontSize: "0.8rem",
    fontWeight: 600,
    lineHeight: 1.4,
  },

  // ─── Footer Actions ───
  modalFooter: {
    flexShrink: 0,
    padding: "14px 24px",
    borderTop: "1px solid rgba(0, 114, 196, 0.1)",
    backgroundColor: "#F8FAFC",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "14px",
    "@media (max-width: 640px)": {
      flexDirection: "column" as const,
      alignItems: "stretch",
      padding: "12px 16px",
      gap: "10px",
    },
  },

  selectionSummary: {
    fontSize: "0.82rem",
    color: "#475569",
    fontWeight: 600,
    lineHeight: 1.4,
    "& strong": {
      color: theme.light.brand.surface.darker || "#00325A",
    },
    "@media (max-width: 640px)": {
      textAlign: "center" as const,
      fontSize: "0.79rem",
    },
  },

  footerButtons: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    flexShrink: 0,
    "@media (max-width: 640px)": {
      width: "100%",
    },
  },

  cancelButton: {
    height: "42px",
    padding: "0 20px",
    borderRadius: "10px",
    border: "1px solid #CBD5E1",
    backgroundColor: "#FFFFFF",
    color: "#334155",
    fontSize: "0.88rem",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "'Open Sans', sans-serif",
    transition: "all 0.18s ease",
    "&:hover": {
      backgroundColor: "#F1F5F9",
      borderColor: "#94A3B8",
    },
    "@media (max-width: 640px)": {
      flex: 1,
    },
  },

  doneButton: {
    height: "42px",
    padding: "0 26px",
    borderRadius: "10px",
    border: "none",
    background: `linear-gradient(90deg, ${theme.light.brand.surface.medium || "#0072C4"} 0%, ${theme.light.brand.surface.dark || "#005ea6"} 100%)`,
    color: "#FFFFFF",
    fontSize: "0.88rem",
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "'Open Sans', sans-serif",
    boxShadow: "0 6px 16px rgba(0, 114, 196, 0.28)",
    transition: "all 0.18s ease",
    "&:hover": {
      transform: "translateY(-1px)",
      boxShadow: "0 8px 20px rgba(0, 114, 196, 0.36)",
    },
    "@media (max-width: 640px)": {
      flex: 1,
    },
  },
}));
