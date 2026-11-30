"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import {
  AUTH_NAV_ITEMS,
  BRAND_NAV_WORDMARK,
  LANGUAGE_OPTIONS,
  PRIMARY_NAV_ITEMS,
  type LanguageOption,
  type NavItem,
} from "@/lib/navigation";

function Chevron() {
  return (
    <svg viewBox="0 0 11 6" width="11" height="6" fill="none" aria-hidden="true">
      <path
        d="M1 1l4.5 4L10 1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckMark() {
  return (
    <svg viewBox="0 0 12 10" width="12" height="10" fill="none" aria-hidden="true">
      <path
        d="M1.5 5.2L4.5 8.2L10.5 1.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HeaderNav() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [language, setLanguage] = useState<LanguageOption>(LANGUAGE_OPTIONS[0]);

  const langWrapRef = useRef<HTMLDivElement>(null);
  const langBtnRef = useRef<HTMLButtonElement>(null);
  const langMenuId = useId();

  useEffect(() => {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => {
      header.toggleAttribute("data-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", drawerOpen);
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (!langOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (langWrapRef.current && !langWrapRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangOpen(false);
        langBtnRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);

  useEffect(() => {
    document.documentElement.lang = language.htmlLang;
  }, [language]);

  const selectLanguage = (option: LanguageOption) => {
    setLanguage(option);
    setLangOpen(false);
  };

  const closeDrawer = () => setDrawerOpen(false);

  const isBusinessPage = Boolean(pathname?.startsWith("/business"));

  const getItemHref = (item: NavItem): string | null => {
    if (!isBusinessPage) return item.href;
    if (item.id === "business") return "/business";
    if (item.id === "gold" || item.id === "silver" || item.id === "platinum") {
      return "#business-treasury";
    }
    if (item.id === "about") return "#strategic-advantage";
    return item.href;
  };

  const isRouteActive = (href: string | null) =>
    Boolean(href && (pathname === href || (href !== "/" && pathname.startsWith(`${href}/`))));

  const isNavItemActive = (item: NavItem) => {
    if (isBusinessPage) {
      return item.id === "business";
    }
    if (!item.href) return false;
    if (item.id === "personal") {
      return pathname === "/" || !pathname.startsWith("/business");
    }
    return isRouteActive(item.href);
  };

  const segmentItems = PRIMARY_NAV_ITEMS.filter((item) => item.group === "segment");
  const mainNavLinks = PRIMARY_NAV_ITEMS.filter((item) => item.group !== "segment");

  return (
    <div className="hdr-nav-row">
      <div className="hdr-inner">
        <Link className="logo" href="/" prefetch={false}>
          {BRAND_NAV_WORDMARK}
        </Link>

        <nav className="hdr-nav" aria-label="Primary">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item);
            const isSegmentEnd = item.id === "business";
            const resolvedHref = getItemHref(item);
            if (!resolvedHref) {
              return (
                <button
                  key={item.id}
                  type="button"
                  className="nav-link nav-link-pending"
                  aria-disabled="true"
                  data-group={item.group}
                  data-segment-end={isSegmentEnd ? "true" : undefined}
                  data-active="false"
                  title="Coming soon"
                >
                  {item.label}
                </button>
              );
            }
            const isSectionAnchor = resolvedHref.startsWith("#");
            if (isSectionAnchor) {
              return (
                <a
                  key={item.id}
                  className="nav-link"
                  href={resolvedHref}
                  data-group={item.group}
                  data-segment-end={isSegmentEnd ? "true" : undefined}
                  data-active="false"
                >
                  {item.label}
                </a>
              );
            }
            return (
              <Link
                key={item.id}
                className="nav-link"
                href={resolvedHref}
                prefetch={
                  item.implemented || (isBusinessPage && item.id === "business")
                    ? undefined
                    : false
                }
                aria-current={active ? "page" : undefined}
                data-group={item.group}
                data-segment-end={isSegmentEnd ? "true" : undefined}
                data-active={active}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hdr-right">
          <div className="lang-wrap" ref={langWrapRef}>
            <button
              ref={langBtnRef}
              type="button"
              className="lang"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-controls={langMenuId}
              aria-label={`Language: ${language.label}`}
              onClick={() => setLangOpen((v) => !v)}
            >
              <span>{language.code}</span>
              <Chevron />
            </button>

            <div
              id={langMenuId}
              className="lang-menu"
              role="listbox"
              aria-label="Select language"
              data-open={langOpen}
              hidden={!langOpen}
            >
              {LANGUAGE_OPTIONS.map((option) => {
                const selected = option.code === language.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    className="lang-option"
                    data-selected={selected}
                    onClick={() => selectLanguage(option)}
                  >
                    <span className="lang-option-code">{option.code}</span>
                    <span className="lang-option-label">{option.label}</span>
                    {selected ? <CheckMark /> : null}
                  </button>
                );
              })}
            </div>
          </div>

          <Link
            className="nav-login"
            href={AUTH_NAV_ITEMS.login.href}
            prefetch={AUTH_NAV_ITEMS.login.implemented ? undefined : false}
            aria-current={isRouteActive(AUTH_NAV_ITEMS.login.href) ? "page" : undefined}
          >
            {AUTH_NAV_ITEMS.login.label}
          </Link>

          <Link
            className="btn btn-sm hdr-cta"
            href={AUTH_NAV_ITEMS.openAccount.href}
            prefetch={AUTH_NAV_ITEMS.openAccount.implemented ? undefined : false}
            aria-current={isRouteActive(AUTH_NAV_ITEMS.openAccount.href) ? "page" : undefined}
          >
            <span className="btn-label">{AUTH_NAV_ITEMS.openAccount.label}</span>
          </Link>
        </div>

        <button
          type="button"
          className="burger"
          aria-expanded={drawerOpen}
          aria-controls="mobile-drawer"
          aria-label={drawerOpen ? "Close menu" : "Open menu"}
          onClick={() => setDrawerOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-drawer" className="drawer" data-open={drawerOpen} inert={!drawerOpen}>
        <nav aria-label="Mobile" className="drawer-nav">
          <div
            className="drawer-item drawer-segments"
            style={{ "--i": 0 } as React.CSSProperties}
            role="group"
            aria-label="Customer experience"
          >
            {segmentItems.map((item) => {
              const active = isNavItemActive(item);
              const resolvedHref = getItemHref(item);
              if (!resolvedHref) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="drawer-segment-link drawer-segment-pending"
                    aria-disabled="true"
                    data-active="false"
                    title="Business experience coming soon"
                  >
                    {item.label}
                  </button>
                );
              }
              return (
                <Link
                  key={item.id}
                  className="drawer-segment-link"
                  href={resolvedHref}
                  prefetch={
                    item.implemented || (isBusinessPage && item.id === "business")
                      ? undefined
                      : false
                  }
                  aria-current={active ? "page" : undefined}
                  data-active={active}
                  onClick={closeDrawer}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="drawer-links">
            {mainNavLinks.map((item, i) => {
              const active = isNavItemActive(item);
              const resolvedHref = getItemHref(item) ?? "/";
              return (
                <div
                  key={item.id}
                  className="drawer-item"
                  style={{ "--i": i + 1 } as React.CSSProperties}
                >
                  {resolvedHref.startsWith("#") ? (
                    <a
                      className="drawer-link"
                      href={resolvedHref}
                      onClick={closeDrawer}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      className="drawer-link"
                      href={resolvedHref}
                      prefetch={item.implemented ? undefined : false}
                      aria-current={active ? "page" : undefined}
                      onClick={closeDrawer}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        <div className="drawer-foot">
          <div
            className="drawer-item drawer-lang-row"
            style={{ "--i": mainNavLinks.length + 1 } as React.CSSProperties}
          >
            <span className="drawer-lang-label">Language</span>
            <div className="drawer-lang-group" role="group" aria-label="Choose language">
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  className="drawer-lang-btn"
                  aria-pressed={option.code === language.code}
                  onClick={() => selectLanguage(option)}
                >
                  {option.code}
                </button>
              ))}
            </div>
          </div>

          <div
            className="drawer-item drawer-actions"
            style={{ "--i": mainNavLinks.length + 2 } as React.CSSProperties}
          >
            <Link
              className="drawer-login"
              href={AUTH_NAV_ITEMS.login.href}
              prefetch={AUTH_NAV_ITEMS.login.implemented ? undefined : false}
              onClick={closeDrawer}
            >
              {AUTH_NAV_ITEMS.login.label}
            </Link>
            <Link
              className="btn"
              href={AUTH_NAV_ITEMS.openAccount.href}
              prefetch={AUTH_NAV_ITEMS.openAccount.implemented ? undefined : false}
              onClick={closeDrawer}
            >
              <span className="btn-label">{AUTH_NAV_ITEMS.openAccount.label}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
