"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { LanguageConfig } from "@/lib/i18n/types";
import {
  ACCOUNT_DROPDOWN_ITEMS,
  AUTH_NAV_ITEMS,
  BRAND_NAV_WORDMARK,
  PRIMARY_NAV_ITEMS,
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
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HeaderNav() {
  const pathname = usePathname();
  const { language, languages, setLocale, t } = useLanguage();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [acctOpen, setAcctOpen] = useState(false);
  const [drawerAcctOpen, setDrawerAcctOpen] = useState(false);

  const langWrapRef = useRef<HTMLDivElement>(null);
  const langBtnRef = useRef<HTMLButtonElement>(null);
  const langMenuId = useId();

  const acctWrapRef = useRef<HTMLDivElement>(null);
  const acctBtnRef = useRef<HTMLButtonElement>(null);
  const acctMenuId = useId();
  const drawerAcctPanelId = useId();

  const isBusinessPage = Boolean(pathname?.startsWith("/business"));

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
    if (!acctOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (acctWrapRef.current && !acctWrapRef.current.contains(e.target as Node)) {
        setAcctOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAcctOpen(false);
        acctBtnRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [acctOpen]);

  const selectLanguage = (option: LanguageConfig) => {
    setLocale(option.locale);
    setLangOpen(false);
  };

  const handleLangTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setLangOpen(true);
      window.requestAnimationFrame(() => {
        const menu = document.getElementById(langMenuId);
        const options = menu?.querySelectorAll<HTMLButtonElement>(".lang-option");
        if (!options || options.length === 0) return;
        if (e.key === "ArrowUp") {
          options[options.length - 1].focus();
        } else {
          options[0].focus();
        }
      });
    }
  };

  const handleLangMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const options = Array.from(
      e.currentTarget.querySelectorAll<HTMLButtonElement>(".lang-option"),
    );
    if (options.length === 0) return;
    const currentIdx = options.indexOf(document.activeElement as HTMLButtonElement);

    if (e.key === "ArrowDown") {
      e.preventDefault();
      options[(currentIdx + 1) % options.length].focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      options[(currentIdx - 1 + options.length) % options.length].focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      options[0].focus();
    } else if (e.key === "End") {
      e.preventDefault();
      options[options.length - 1].focus();
    }
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setDrawerAcctOpen(false);
  };

  const getItemHref = (item: NavItem): string => {
    if (!isBusinessPage) return item.href;
    if (item.id === "about") return "#strategic-advantage";
    return item.href;
  };

  const isRouteActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  const isAccountOptionActive = (optionId: "personal" | "business") =>
    optionId === "business" ? isBusinessPage : !isBusinessPage;

  const activeAccountLabel = isBusinessPage
    ? t.nav.accountOptions.business
    : t.nav.accountOptions.personal;

  return (
    <div className="hdr-nav-row">
      <div className="hdr-inner">
        <div className="hdr-left">
          <Link className="logo" href="/" prefetch={false}>
            {BRAND_NAV_WORDMARK}
          </Link>

          <nav className="hdr-nav" aria-label={t.nav.primaryAria}>
            {PRIMARY_NAV_ITEMS.map((item) => {
              const resolvedHref = getItemHref(item);
              const isSectionAnchor = resolvedHref.startsWith("#");
              const active = !isSectionAnchor && isRouteActive(resolvedHref);
              const label = t.nav.items[item.id];

              if (isSectionAnchor) {
                return (
                  <a
                    key={item.id}
                    className="nav-link"
                    href={resolvedHref}
                    data-group={item.group}
                    data-active="false"
                  >
                    {label}
                  </a>
                );
              }

              return (
                <Link
                  key={item.id}
                  className="nav-link"
                  href={resolvedHref}
                  prefetch={item.implemented ? undefined : false}
                  aria-current={active ? "page" : undefined}
                  data-group={item.group}
                  data-active={active}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hdr-right">
          <div className="lang-wrap" ref={langWrapRef}>
            <button
              ref={langBtnRef}
              type="button"
              className="lang"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-controls={langMenuId}
              aria-label={`${t.nav.languageAriaPrefix}: ${language.label}`}
              onClick={() => {
                setLangOpen((v) => !v);
                setAcctOpen(false);
              }}
              onKeyDown={handleLangTriggerKeyDown}
            >
              <span>{language.code}</span>
              <Chevron />
            </button>

            <div
              id={langMenuId}
              className="lang-menu"
              role="listbox"
              aria-label={t.nav.selectLanguageAria}
              data-open={langOpen}
              hidden={!langOpen}
              onKeyDown={handleLangMenuKeyDown}
            >
              {languages.map((option) => {
                const selected = option.code === language.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    className="lang-option"
                    data-selected={selected}
                    onClick={() => {
                      selectLanguage(option);
                      langBtnRef.current?.focus();
                    }}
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
            {t.nav.login}
          </Link>

          <Link
            className="nav-create-acct"
            href={AUTH_NAV_ITEMS.openAccount.href}
            prefetch={AUTH_NAV_ITEMS.openAccount.implemented ? undefined : false}
            aria-current={isRouteActive(AUTH_NAV_ITEMS.openAccount.href) ? "page" : undefined}
          >
            {t.nav.createAccount}
          </Link>

          <div className="acct-wrap" ref={acctWrapRef}>
            <button
              ref={acctBtnRef}
              type="button"
              className="btn btn-sm hdr-cta hdr-acct-trigger"
              aria-haspopup="menu"
              aria-expanded={acctOpen}
              aria-controls={acctMenuId}
              aria-label={`${t.nav.accountTypesAria}: ${activeAccountLabel}`}
              onClick={() => {
                setAcctOpen((v) => !v);
                setLangOpen(false);
              }}
            >
              <span className="btn-label">{activeAccountLabel}</span>
              <span className="btn-arrow hdr-acct-chevron" aria-hidden="true">
                <Chevron />
              </span>
            </button>

            <div
              id={acctMenuId}
              className="hdr-acct-menu"
              role="menu"
              aria-label={t.nav.accountTypesAria}
              data-open={acctOpen}
              hidden={!acctOpen}
            >
              {ACCOUNT_DROPDOWN_ITEMS.map((option) => {
                const selected = isAccountOptionActive(option.id);
                return (
                  <Link
                    key={option.id}
                    role="menuitem"
                    href={option.href}
                    className="hdr-acct-option"
                    data-selected={selected}
                    aria-current={selected ? "page" : undefined}
                    onClick={() => setAcctOpen(false)}
                  >
                    <span className="hdr-acct-check" aria-hidden="true">
                      {selected ? <CheckMark /> : null}
                    </span>
                    <span className="hdr-acct-label">
                      {t.nav.accountOptions[option.id]}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="burger"
          aria-expanded={drawerOpen}
          aria-controls="mobile-drawer"
          aria-label={drawerOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
          onClick={() => setDrawerOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-drawer" className="drawer" data-open={drawerOpen} inert={!drawerOpen}>
        <nav aria-label={t.nav.mobileAria} className="drawer-nav">
          <div className="drawer-links">
            {PRIMARY_NAV_ITEMS.map((item, i) => {
              const resolvedHref = getItemHref(item);
              const isSectionAnchor = resolvedHref.startsWith("#");
              const active = !isSectionAnchor && isRouteActive(resolvedHref);
              const label = t.nav.items[item.id];
              return (
                <div
                  key={item.id}
                  className="drawer-item"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  {isSectionAnchor ? (
                    <a className="drawer-link" href={resolvedHref} onClick={closeDrawer}>
                      {label}
                    </a>
                  ) : (
                    <Link
                      className="drawer-link"
                      href={resolvedHref}
                      prefetch={item.implemented ? undefined : false}
                      aria-current={active ? "page" : undefined}
                      onClick={closeDrawer}
                    >
                      {label}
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
            style={{ "--i": PRIMARY_NAV_ITEMS.length } as React.CSSProperties}
          >
            <span className="drawer-lang-label">{t.nav.languageLabel}</span>
            <div className="drawer-lang-group" role="group" aria-label={t.nav.chooseLanguageAria}>
              {languages.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  className="drawer-lang-btn"
                  aria-pressed={option.code === language.code}
                  aria-label={`${option.code} — ${option.label}`}
                  onClick={() => selectLanguage(option)}
                >
                  {option.code}
                </button>
              ))}
            </div>
          </div>

          <div
            className="drawer-item drawer-actions"
            style={{ "--i": PRIMARY_NAV_ITEMS.length + 1 } as React.CSSProperties}
          >
            <Link
              className="drawer-login"
              href={AUTH_NAV_ITEMS.login.href}
              prefetch={AUTH_NAV_ITEMS.login.implemented ? undefined : false}
              onClick={closeDrawer}
            >
              {t.nav.login}
            </Link>

            <Link
              className="drawer-create-acct"
              href={AUTH_NAV_ITEMS.openAccount.href}
              prefetch={AUTH_NAV_ITEMS.openAccount.implemented ? undefined : false}
              onClick={closeDrawer}
            >
              {t.nav.createAccount}
            </Link>

            <div className="drawer-acct-wrap">
              <button
                type="button"
                className="btn drawer-acct-trigger"
                aria-expanded={drawerAcctOpen}
                aria-controls={drawerAcctPanelId}
                aria-label={`${t.nav.accountTypesAria}: ${activeAccountLabel}`}
                onClick={() => setDrawerAcctOpen((v) => !v)}
              >
                <span className="btn-label">{activeAccountLabel}</span>
                <span className="btn-arrow drawer-acct-chevron" aria-hidden="true">
                  <Chevron />
                </span>
              </button>

              <div
                id={drawerAcctPanelId}
                className="drawer-acct-menu"
                data-open={drawerAcctOpen}
                hidden={!drawerAcctOpen}
              >
                {ACCOUNT_DROPDOWN_ITEMS.map((option) => {
                  const selected = isAccountOptionActive(option.id);
                  return (
                    <Link
                      key={option.id}
                      href={option.href}
                      className="drawer-acct-option"
                      data-selected={selected}
                      aria-current={selected ? "page" : undefined}
                      onClick={closeDrawer}
                    >
                      <span className="drawer-acct-check" aria-hidden="true">
                        {selected ? <CheckMark /> : null}
                      </span>
                      <span>{t.nav.accountOptions[option.id]}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
