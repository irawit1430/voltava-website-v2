/**
 * Button: pill CTA. Renders next/link for internal hrefs, <a> for external/tel:/mailto:, <button> when no href.
 * Props: href, variant "primary" (lime) | "dark" | "ghost", size "md" | "sm", arrow (bool, default true), className, ...native props.
 * Styles live in globals.css (.btn, .btn-primary, .btn-dark, .btn-ghost, .btn-sm, .btn-arrow).
 */
import Link from "next/link";

// Two arrows: on hover the first slides out and the second slides in (see .btn-arrow in globals.css)
const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Button({ href = undefined, variant = "primary", size = "md", arrow = true, className = "", children, ...rest }) {
  const cls = `btn btn-${variant}${size === "sm" ? " btn-sm" : ""}${className ? ` ${className}` : ""}`;
  const inner = (
    <>
      {children}
      {arrow && (
        <span className="btn-arrow" aria-hidden="true">
          <Arrow />
          <Arrow />
        </span>
      )}
    </>
  );

  if (!href) {
    return (
      <button type="button" className={cls} {...rest}>
        {inner}
      </button>
    );
  }
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={cls} prefetch={href.includes("?") ? false : undefined} {...rest}>
        {inner}
      </Link>
    );
  }
  const web = /^https?:/.test(href);
  return (
    <a href={href} className={cls} {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {inner}
    </a>
  );
}
