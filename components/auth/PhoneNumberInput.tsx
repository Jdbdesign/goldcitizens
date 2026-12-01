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

interface PhoneNumberInputProps {
  label?: string;
  countryCode: string;
  dialCode: string;
  phoneNumber: string;
  onCountryDialChange: (country: CountryOption) => void;
  onPhoneChange: (nextNumber: string) => void;
  onBlur?: () => void;
  error?: string | null;
  required?: boolean;
}

function ChevronDown() {
  return (
    <svg viewBox="0 0 12 8" width="11" height="7" fill="none" aria-hidden="true">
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

const PhoneNumberInput = forwardRef<HTMLInputElement, PhoneNumberInputProps>(
  function PhoneNumberInput(
    {
      label = "Phone Number",
      countryCode,
      dialCode,
      phoneNumber,
      onCountryDialChange,
      onPhoneChange,
      onBlur,
      error,
      required = true,
    },
    ref,
  ) {
    const id = useId();
    const errorId = `${id}-error`;
    const listId = `${id}-dial-list`;

    const wrapRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLInputElement>(null);

    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [highlightedIdx, setHighlightedIdx] = useState(0);

    const currentCountry = useMemo(
      () => findCountryByCode(countryCode) ?? findCountryByCode("GB") ?? COUNTRIES[0],
      [countryCode],
    );

    const filtered = useMemo(() => {
      const q = query.trim().toLowerCase();
      if (!q) return COUNTRIES;
      return COUNTRIES.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.dialCode.toLowerCase().includes(q),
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
      const onKey = (e: globalThis.KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
      };
      document.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("keydown", onKey);
      return () => {
        window.cancelAnimationFrame(timer);
        document.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("keydown", onKey);
      };
    }, [open]);

    const handleSelectCountry = (country: CountryOption) => {
      onCountryDialChange(country);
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
        if (choice) handleSelectCountry(choice);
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
          <div className="auth-phone-shell" data-invalid={Boolean(error)}>
            <button
              type="button"
              className="auth-dial-trigger"
              aria-haspopup="listbox"
              aria-expanded={open}
              aria-controls={listId}
              aria-label={`Country calling code ${currentCountry.name} ${dialCode}`}
              onClick={() => {
                setHighlightedIdx(0);
                setOpen((prev) => !prev);
              }}
            >
              <CountryFlag code={currentCountry.code} />
              <span className="auth-dial-code">{dialCode}</span>
              <span className="auth-select-chevron" data-open={open} aria-hidden="true">
                <ChevronDown />
              </span>
            </button>

            <span className="auth-phone-divider" aria-hidden="true" />

            <input
              ref={ref}
              id={id}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              value={phoneNumber}
              placeholder="Enter phone number"
              required={required}
              aria-invalid={error ? "true" : undefined}
              aria-describedby={error ? errorId : undefined}
              className="auth-input auth-phone-input"
              onChange={(e) => onPhoneChange(e.target.value)}
              onBlur={onBlur}
            />
          </div>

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
                  placeholder="Search country or +code..."
                  aria-label="Search country calling code"
                  className="auth-dropdown-search"
                />
              </div>

              <div
                id={listId}
                role="listbox"
                aria-label="Country calling codes"
                className="auth-dropdown-list"
              >
                {filtered.length === 0 ? (
                  <p className="auth-dropdown-empty">No matching calling codes found.</p>
                ) : (
                  filtered.map((country, idx) => {
                    const selected = country.code === currentCountry.code;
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
                        onClick={() => handleSelectCountry(country)}
                      >
                        <CountryFlag code={country.code} />
                        <span className="auth-dropdown-name">{country.name}</span>
                        <span className="auth-dropdown-dial">{country.dialCode}</span>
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

export default PhoneNumberInput;
