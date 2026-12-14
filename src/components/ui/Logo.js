import { MARK, WORD, ENERGY } from "./logoShapes";

export default function Logo({ variant = "full", tone = "light", className, title = "Voltava Energy" }) {
  const dark = tone === "dark";
  const box = variant === "mark" ? "-2 -2 532 370"
    : variant === "wordmark" ? "590 70 1526 320"
    : "0 0 2150 440";

  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={box} role="img"
      aria-label={title} className={className} style={{ display: "block" }}>
      {variant !== "wordmark" && (
        <g transform={variant === "mark" ? undefined : "translate(38 37)"}>
          <path fill={dark ? "#ffffff" : "#07183F"} d={MARK[0]} />
          <path fill="#00BF9D" d={MARK[1]} />
          <path fill="#005852" d={MARK[2]} />
        </g>
      )}
      {variant !== "mark" && (
        <g transform="translate(592 72)" fillRule="evenodd">
          <path fill={dark ? "#ffffff" : "#07183F"} d={WORD.ink} />
          <path fill={dark ? "#00BF9D" : "#005852"} transform="translate(36 233)" d={ENERGY} />
        </g>
      )}
    </svg>
  );
}
