import React, { useState, useRef, useEffect, useMemo } from "react";
import styles from "./DatePicker.module.css";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function toIsoDate(d) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function formatDisplay(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${d}/${m}/${y}`;
}

export default function DatePicker({
  id,
  value,
  onChange,
  min,
  placeholder = "dd/mm/yyyy",
  variant = "light",
}) {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState("bottom");
  const rootRef = useRef(null);

  const todayIso = useMemo(() => toIsoDate(new Date()), []);
  const minIso = min || todayIso;

  const initialView = useMemo(() => {
    const ref = value || todayIso;
    const [y, m] = ref.split("-").map(Number);
    return { year: y || new Date().getFullYear(), month: (m ? m - 1 : new Date().getMonth()) };
  }, [value, todayIso]);

  const [viewYear, setViewYear] = useState(initialView.year);
  const [viewMonth, setViewMonth] = useState(initialView.month);

  useEffect(() => {
    if (!open) return;
    const ref = value || todayIso;
    const [y, m] = ref.split("-").map(Number);
    if (y && m) {
      setViewYear(y);
      setViewMonth(m - 1);
    }
  }, [open, value, todayIso]);

  useEffect(() => {
    if (!open) return;
    const updatePosition = () => {
      if (!rootRef.current) return;
      const rect = rootRef.current.getBoundingClientRect();
      const headerHeight = 110;
      const popoverHeight = 350;
      const spaceBelow = window.innerHeight - rect.bottom - 12;
      const spaceAbove = rect.top - headerHeight;
      setPlacement(
        spaceBelow < 120 && spaceAbove >= popoverHeight
          ? "top"
          : "bottom"
      );
    };
    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true, capture: true });
    window.addEventListener("resize", updatePosition, { passive: true });
    return () => {
      window.removeEventListener("scroll", updatePosition, { capture: true });
      window.removeEventListener("resize", updatePosition);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  const days = useMemo(() => {
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
    for (let d = 1; d <= totalDays; d++) {
      const iso = toIsoDate(new Date(viewYear, viewMonth, d));
      cells.push({ day: d, iso, disabled: iso < minIso });
    }
    return cells;
  }, [viewYear, viewMonth, minIso]);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const isDark = variant === "dark";

  return (
    <div ref={rootRef} className={`${styles.cdp} ${open ? styles.isOpen : ""}`}>
      <button
        type="button"
        id={id}
        className={`${styles.trigger} ${
          isDark ? styles.triggerDark : styles.triggerLight
        } ${
          !value
            ? isDark
              ? styles.isPlaceholderDark
              : styles.isPlaceholderLight
            : ""
        }`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className={styles.val}>
          {value ? formatDisplay(value) : placeholder}
        </span>
        <svg className={styles.calIco} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 2v4" />
          <path d="M16 2v4" />
          <rect width="18" height="18" x="3" y="4" rx="2" />
          <path d="M3 10h18" />
        </svg>
      </button>

      {open && (
        <div
          className={`${styles.popover} ${
            placement === "top" ? styles.popoverTop : ""
          }`}
          role="dialog"
          aria-label="Choose preferred date"
        >
          <div className={styles.header}>
            <span className={styles.monthTitle}>
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <div className={styles.navBtns}>
              <button
                type="button"
                className={styles.navBtn}
                onClick={prevMonth}
                aria-label="Previous month"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className={styles.navBtn}
                onClick={nextMonth}
                aria-label="Next month"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>

          <div className={styles.weekdays}>
            {WEEKDAYS.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>

          <div className={styles.grid}>
            {days.map((cell, idx) =>
              cell ? (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={cell.disabled}
                  className={`${styles.day} ${
                    cell.iso === todayIso ? styles.dayToday : ""
                  } ${cell.iso === value ? styles.daySelected : ""}`}
                  onClick={() => {
                    onChange(cell.iso);
                    setOpen(false);
                  }}
                >
                  {cell.day}
                </button>
              ) : (
                <span key={`empty-${idx}`} />
              )
            )}
          </div>

          <div className={styles.footer}>
            <button
              type="button"
              className={styles.footBtn}
              onClick={() => {
                onChange("");
                setOpen(false);
              }}
            >
              Clear
            </button>
            <button
              type="button"
              className={styles.footBtn}
              onClick={() => {
                onChange(todayIso);
                setOpen(false);
              }}
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
