"use client";

interface CountryFlagProps {
  code: string;
}

export default function CountryFlag({ code }: CountryFlagProps) {
  const iso = code.trim().toUpperCase();

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/flags/${iso}.svg`}
      alt=""
      width={22}
      height={15}
      loading="lazy"
      decoding="async"
      aria-hidden="true"
      className="auth-flag-img"
    />
  );
}
