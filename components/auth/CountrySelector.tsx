"use client";

import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { COUNTRIES, findCountryByCode } from "@/lib/auth/countries";
import type { CountryOption } from "@/lib/auth/types";
import CountryFlag from "./CountryFlag";

interface CountrySelectorProps {
  label?: string;
  value: string;
  onChange: (country: CountryOption) => void;
  error?: string | null;
  placeholder?: string;
  required?: boolean;
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.45" />
      <ellipse cx="10" cy="10" rx="3.4" ry="7.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.8 10H17.2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg viewBox="0 0 12 8" width="12" height="8" fill="none" aria-hidden="true">
      <path
        d="M1.5 1.5L6 6L10.5 1.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const CountrySelector = forwardRef<HTMLButtonElement, CountrySelectorProps>(
  function CountrySelector(
    {
      label = "Country of Residence",
      value,
      onChange,
      error,
      placeholder = "Select your country of residence",
      required = true,
    },
    ref,
  ) {
    const id = useId();
    const listboxId = `${id}-listbox`;
    const errorId = `${id}-error`;

    const wrapRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLInputElement>(null);
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [highlightedIdx, setHighlightedIdx] = useState(0);

    const selectedCountry = useMemo(() => findCountryByCode(value), [value]);

    const filtered = useMemo(() => {
      const q = query.trim().toLowerCase();
      if (!q) return COUNTRIES;
      return COUNTRIES.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.dialCode.includes(q),
      );
    }, [query]);

    useEffect(() => {
      if (!open) return;
      const timer = window.requestAnimationFrame(() => searchRef.current?.focus());

      const onPointerDown = (e: PointerEvent) => {
        if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
          setOpen(false);
        }
      };
      const onKeyDown = (e: globalThis.KeyboardEvent) => {
        if (e.key === "Escape") {
          setOpen(false);
        }
      };
      document.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("keydown", onKeyDown);
      return () => {
        window.cancelAnimationFrame(timer);
        document.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("keydown", onKeyDown);
      };
    }, [open]);

    const handleSelect = (country: CountryOption) => {
      onChange(country);
      setOpen(false);
      setQuery("");
    };

    const handleSearchKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightedIdx((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length,
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightedIdx((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length,
        );
      } else if (e.key === "Enter") {
        e.preventDefault();
        const choice = filtered[highlightedIdx];
        if (choice) handleSelect(choice);
      } else if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      }
    };

    return (
      <div className="auth-field" ref={wrapRef}>
        <div className="auth-field-header">
          <label htmlFor={id} className="auth-label">
            <span>{label}</span>
            {required ? (
              <span className="auth-required-mark" aria-hidden="true">
                *
              </span>
            ) : null}
          </label>
        </div>

        <div className="auth-select-wrap">
          <button
            ref={ref}
            id={id}
            type="button"
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? errorId : undefined}
            className="auth-select-trigger"
            data-invalid={Boolean(error)}
            data-placeholder={!selectedCountry}
            onClick={() => {
              setHighlightedIdx(0);
              setOpen((prev) => !prev);
            }}
          >
            <span className="auth-input-icon" aria-hidden="true">
              <GlobeIcon />
            </span>

            <span className="auth-select-value">
              {selectedCountry ? (
                <>
                  <CountryFlag code={selectedCountry.code} />
                  <span>{selectedCountry.name}</span>
                </>
              ) : (
                placeholder
              )}
            </span>

            <span className="auth-select-chevron" data-open={open} aria-hidden="true">
              <ChevronDown />
            </span>
          </button>

          {open ? (
            <div className="auth-dropdown-panel">
              <div className="auth-dropdown-search-wrap">
                <input
                  ref={searchRef}
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setHighlightedIdx(0);
                  }}
                  onKeyDown={handleSearchKeyDown}
                  placeholder="Search country or code..."
                  aria-label="Search country of residence"
                  className="auth-dropdown-search"
                />
              </div>

              <div
                id={listboxId}
                role="listbox"
                aria-label="Supported countries"
                className="auth-dropdown-list"
              >
                {filtered.length === 0 ? (
                  <p className="auth-dropdown-empty">No matching countries found.</p>
                ) : (
                  filtered.map((country, idx) => {
                    const selected = country.code === value;
                    const highlighted = idx === highlightedIdx;
                    return (
                      <button
                        key={country.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        className="auth-dropdown-option"
                        data-selected={selected}
                        data-highlighted={highlighted}
                        onMouseEnter={() => setHighlightedIdx(idx)}
                        onClick={() => handleSelect(country)}
                      >
                        <CountryFlag code={country.code} />
                        <span className="auth-dropdown-name">{country.name}</span>
                        {selected ? (
                          <span className="auth-dropdown-check" aria-hidden="true">
                            ✓
                          </span>
                        ) : null}
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          ) : null}
        </div>

        {error ? (
          <p id={errorId} className="auth-field-error" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);

export default CountrySelector;
