import React, { useState, useRef, useEffect, useMemo } from "react";
import styles from "./SearchableSelect.module.css";

export default function SearchableSelect({
  id,
  value,
  onChange,
  options = [],
  placeholder = "Select...",
  searchPlaceholder = "Search...",
  emptyText = "No matching options",
  variant = "light",
  invalid = false,
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightIdx, setHighlightIdx] = useState(0);
  const [menuPos, setMenuPos] = useState({ placement: "bottom", maxHeight: 240 });
  const rootRef = useRef(null);
  const searchInputRef = useRef(null);
  const listRef = useRef(null);

  const normalizedOptions = useMemo(
    () =>
      options.map((opt) =>
        typeof opt === "string" ? { value: opt, label: opt } : opt
      ),
    [options]
  );

  const selectedOption = useMemo(
    () => normalizedOptions.find((o) => o.value === value),
    [normalizedOptions, value]
  );

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return normalizedOptions;
    return normalizedOptions.filter((o) => o.label.toLowerCase().includes(q));
  }, [normalizedOptions, query]);

  useEffect(() => {
    if (!open) return;
    const updatePosition = () => {
      if (!rootRef.current) return;
      const rect = rootRef.current.getBoundingClientRect();
      const headerHeight = 110;
      const spaceBelow = window.innerHeight - rect.bottom - 12;
      const spaceAbove = rect.top - headerHeight;
      const openTop = spaceBelow < 120 && spaceAbove >= 280;
      const maxHeight = openTop
        ? Math.min(240, Math.max(120, Math.floor(spaceAbove - 64)))
        : 240;
      setMenuPos({ placement: openTop ? "top" : "bottom", maxHeight });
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
    setQuery("");
    const activeIdx = normalizedOptions.findIndex((o) => o.value === value);
    setHighlightIdx(activeIdx >= 0 ? activeIdx : 0);
    const t = setTimeout(() => {
      searchInputRef.current?.focus();
    }, 10);
    return () => clearTimeout(t);
  }, [open, normalizedOptions, value]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
    };
  }, [open]);

  useEffect(() => {
    setHighlightIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.children[highlightIdx];
    if (activeEl && activeEl.scrollIntoView) {
      activeEl.scrollIntoView({ block: "nearest" });
    }
  }, [highlightIdx, open]);

  const handleSelect = (optValue) => {
    onChange(optValue);
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIdx((prev) =>
        filteredOptions.length ? (prev + 1) % filteredOptions.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIdx((prev) =>
        filteredOptions.length
          ? (prev - 1 + filteredOptions.length) % filteredOptions.length
          : 0
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredOptions[highlightIdx]) {
        handleSelect(filteredOptions[highlightIdx].value);
      }
    }
  };

  const displayLabel = selectedOption ? selectedOption.label : placeholder;
  const isPlaceholder = !selectedOption || selectedOption.value === "";
  const isDark = variant === "dark";

  return (
    <div
      ref={rootRef}
      className={`${styles.csel} ${open ? styles.isOpen : ""}`}
    >
      <button
        type="button"
        id={id}
        className={`${styles.trigger} ${
          isDark ? styles.triggerDark : styles.triggerLight
        } ${
          isPlaceholder
            ? isDark
              ? styles.isPlaceholderDark
              : styles.isPlaceholderLight
            : ""
        }`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-invalid={invalid ? "true" : undefined}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
      >
        <span className={styles.val}>{displayLabel}</span>
      </button>

      {open && (
        <div
          className={`${styles.menu} ${
            menuPos.placement === "top" ? styles.menuTop : ""
          }`}
          role="dialog"
          aria-label={placeholder}
        >
          <div className={styles.searchWrap}>
            <svg
              className={styles.searchIco}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              ref={searchInputRef}
              type="text"
              className={styles.searchInput}
              placeholder={searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          <ul
            ref={listRef}
            className={styles.list}
            role="listbox"
            style={{ maxHeight: `${menuPos.maxHeight}px` }}
          >
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt, idx) => {
                const isSelected = opt.value === value;
                const isHighlighted = idx === highlightIdx;
                return (
                  <li
                    key={`${opt.value}-${idx}`}
                    role="option"
                    aria-selected={isSelected}
                    className={`${styles.opt} ${
                      isSelected ? styles.isSelected : ""
                    } ${isHighlighted ? styles.isHighlighted : ""}`}
                    onMouseEnter={() => setHighlightIdx(idx)}
                    onClick={() => handleSelect(opt.value)}
                  >
                    <span>{opt.label}</span>
                    {isSelected && (
                      <svg
                        className={styles.chk}
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    )}
                  </li>
                );
              })
            ) : (
              <li className={styles.empty}>
                {normalizedOptions.length === 0 ? emptyText : "No matching options"}
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
