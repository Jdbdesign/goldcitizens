"use client";

export type HeroStoryState = {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
};

type Props = {
  activeState: HeroStoryState;
  exitingState: HeroStoryState | null;
  hasTransitioned: boolean;
  transitionCycle: number;
};

export default function HeroText({
  activeState,
  exitingState,
  hasTransitioned,
  transitionCycle,
}: Props) {
  return (
    <div className="hero-text">
      <div className="hero-copy-stage">
        {exitingState ? (
          <div
            key={`out-${transitionCycle}-${exitingState.id}`}
            className="hero-copy-layer"
            data-transition="out"
            aria-hidden="true"
          >
            <p className="hero-eyebrow">{exitingState.eyebrow}</p>
            <p className="hero-title">{exitingState.headline}</p>
            <p className="hero-desc">{exitingState.description}</p>
          </div>
        ) : null}

        <div
          key={`in-${hasTransitioned ? transitionCycle : 0}-${activeState.id}`}
          className="hero-copy-layer"
          data-transition={hasTransitioned ? "in" : "none"}
        >
          <p className="hero-eyebrow">{activeState.eyebrow}</p>
          <h1 className="hero-title">{activeState.headline}</h1>
          <p className="hero-desc">{activeState.description}</p>
        </div>
      </div>
    </div>
  );
}
