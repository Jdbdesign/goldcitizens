"use client";

import { Fragment } from "react";

export type HeroStoryState = {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
};

function renderHeadline(text: string) {
  const lines = text.split("\n");
  if (lines.length === 1) return text;
  return lines.map((line, i) => (
    <Fragment key={i}>
      {i > 0 ? <br /> : null}
      {line}
    </Fragment>
  ));
}

type Props = {
  states: readonly HeroStoryState[];
  activeIdx: number;
  exitingIdx: number | null;
  hasTransitioned: boolean;
};

export default function HeroText({
  states,
  activeIdx,
  exitingIdx,
  hasTransitioned,
}: Props) {
  return (
    <div className="hero-text">
      <div className="hero-copy-stage">
        {states.map((state, idx) => {
          const isActive = idx === activeIdx;
          const isExiting = idx === exitingIdx && !isActive;
          const layerState = isActive ? "active" : isExiting ? "exiting" : "idle";

          return (
            <div
              key={state.id}
              className="hero-copy-layer"
              data-state={layerState}
              data-animate={hasTransitioned ? "true" : "false"}
              aria-hidden={!isActive}
            >
              <p className="hero-eyebrow">{state.eyebrow}</p>
              <h1 className="hero-title">{renderHeadline(state.headline)}</h1>
              <p className="hero-desc">{state.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
