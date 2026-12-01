"use client";

import { useEffect, useRef, useState } from "react";
import { CONSENT_KEY, OPEN_COOKIE_SETTINGS, readCookieConsent, saveCookieConsent } from "@/lib/cookie-consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const sync = () => setVisible(!readCookieConsent());
    const open = () => {
      const saved = readCookieConsent();
      setAnalytics(saved?.analytics ?? false);
      setMarketing(saved?.marketing ?? false);
      setStorageError(false);
      dialog.current?.showModal();
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === CONSENT_KEY || event.key === null) {
        sync();
        // Never overwrite another tab's newer choice with an open, stale form.
        dialog.current?.close();
      }
    };
    const frame = requestAnimationFrame(sync);
    window.addEventListener(OPEN_COOKIE_SETTINGS, open);
    window.addEventListener("storage", onStorage);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(OPEN_COOKIE_SETTINGS, open);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function save(allowAnalytics: boolean, allowMarketing: boolean) {
    if (!saveCookieConsent(allowAnalytics, allowMarketing)) {
      setStorageError(true);
      return;
    }
    setStorageError(false);
    setVisible(false);
    dialog.current?.close();
  }

  return (
    <>
      {visible && (
        <aside className="cookie-banner" aria-labelledby="cookie-title" lang="en" dir="ltr">
          <div className="cookie-copy">
            <span className="cookie-eyebrow">YOUR PRIVACY</span>
            <h2 id="cookie-title">Your visit. Your choice.</h2>
            <p>We use essential storage to keep GoldCitizens working and remember your preferences. You decide whether to allow optional analytics and marketing.</p>
          </div>
          <div className="cookie-actions">
            <button className="cookie-button" onClick={() => save(false, false)}>Reject optional</button>
            <button className="cookie-button" onClick={() => save(true, true)}>Accept all</button>
            <button className="cookie-settings-link" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}>Manage preferences</button>
          </div>
          {storageError && <p className="cookie-error" role="alert">Your browser could not save your choice. Please enable site storage and try again. Optional tracking remains off.</p>}
        </aside>
      )}
      <dialog ref={dialog} className="cookie-dialog" aria-labelledby="cookie-preferences-title" aria-describedby="cookie-preferences-description" lang="en" dir="ltr">
        <div className="cookie-dialog-heading">
          <span className="cookie-eyebrow">YOUR PRIVACY</span>
          <button className="cookie-close" aria-label="Close cookie preferences" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <h2 id="cookie-preferences-title">Cookie preferences</h2>
        <p id="cookie-preferences-description">Choose what you share. Essential storage stays on; optional categories are off unless you allow them. You can revisit your choices through Cookie Policy in the footer.</p>
        <div className="cookie-category">
          <div><h3>Essential</h3><p>Supports language preferences, account and onboarding flows, and your cookie choice. Your consent choice is stored on this browser for six months.</p></div>
          <span className="cookie-required">Always on</span>
        </div>
        <label className="cookie-category">
          <div><h3>Analytics</h3><p>Helps us understand how the website is used. No optional analytics tools are currently installed.</p></div>
          <input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} aria-label="Allow analytics" />
        </label>
        <label className="cookie-category">
          <div><h3>Marketing</h3><p>Supports personalised advertising and campaign measurement. No marketing trackers are currently installed.</p></div>
          <input type="checkbox" checked={marketing} onChange={(event) => setMarketing(event.target.checked)} aria-label="Allow marketing" />
        </label>
        <div className="cookie-dialog-actions">
          <button className="cookie-button" onClick={() => save(false, false)}>Reject optional</button>
          <button className="cookie-button cookie-button-gold" onClick={() => save(analytics, marketing)}>Save preferences</button>
        </div>
        {storageError && <p className="cookie-error" role="alert">Unable to save. Please enable site storage and try again. Optional tracking remains off.</p>}
      </dialog>
    </>
  );
}
