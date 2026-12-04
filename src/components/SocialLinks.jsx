import SOCIAL_LINKS from "../data/socials";
import track from "../hooks/useTrack";

export function SocialIcon({ id, size = 16, className = "" }) {
  switch (id) {
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className={className}>
          <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className={className}>
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.86 4.43c1.22-1.2 1.96-2.86 1.96-4.66V8.73a8.16 8.16 0 0 0 4.77 1.52V6.8a4.85 4.85 0 0 1-1-.11z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className={className}>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function SocialLinks({ variant = "hero", location = "hero_top" }) {
  if (variant === "nav") {
    return (
      <div className="hidden lg:flex items-center gap-0.5 mr-1 pr-1.5 border-r border-line">
        {SOCIAL_LINKS.map((s) => (
          <a
            key={s.id}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.label} (${s.handle})`}
            title={`${s.label} · ${s.handle}`}
            onClick={() => track("social_click", { platform: s.id, location, url: s.url })}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:text-brand hover:bg-surface2 transition-colors"
          >
            <SocialIcon id={s.id} size={15} />
          </a>
        ))}
      </div>
    );
  }

  if (variant === "drawer") {
    return (
      <div className="mt-2 pt-3 border-t border-line">
        <p className="px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-faint mb-2">
          Follow The Split Plate
        </p>
        <div className="grid grid-cols-2 gap-2 px-1">
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("social_click", { platform: s.id, location, url: s.url })}
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-surface border border-line hover:border-brand/50 transition-colors"
            >
              <SocialIcon id={s.id} size={15} className={s.iconColor} />
              <div className="min-w-0">
                <div className="text-xs font-bold text-ink leading-tight">{s.label}</div>
                <div className="text-[10px] text-muted truncate">{s.handle}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {SOCIAL_LINKS.map((s) => (
          <a
            key={s.id}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.label} (${s.handle})`}
            onClick={() => track("social_click", { platform: s.id, location, url: s.url })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-line text-xs font-semibold text-muted hover:text-ink hover:border-brand/50 transition-colors"
          >
            <SocialIcon id={s.id} size={13} className={s.iconColor} />
            <span>{s.label}</span>
          </a>
        ))}
      </div>
    );
  }

  // Default: prominent top-of-home strip
  return (
    <div className="bg-surface/80 border border-line rounded-2xl p-2.5 sm:px-4 sm:py-2.5 backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="flex items-center justify-center sm:justify-start gap-2 px-1">
          <span className="inline-block w-2 h-2 rounded-full bg-brand" aria-hidden="true" />
          <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-muted">
            Watch &amp; Follow
          </span>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("social_click", { platform: s.id, location, url: s.url })}
              className={`group flex items-center justify-between sm:justify-start gap-2 px-3 py-1.5 rounded-xl bg-page/70 border border-line transition-all hover:-translate-y-0.5 ${s.accentHover}`}
            >
              <span className="flex items-center gap-2 min-w-0">
                <SocialIcon id={s.id} size={15} className={`${s.iconColor} flex-shrink-0`} />
                <span className="text-xs font-bold text-ink">{s.label}</span>
                <span className="text-[11px] text-muted hidden md:inline truncate">{s.handle}</span>
              </span>
              <svg
                viewBox="0 0 16 16"
                width="11"
                height="11"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="text-faint group-hover:text-ink transition-colors flex-shrink-0"
              >
                <path d="M4.5 11.5L11.5 4.5M6 4.5h5.5V10" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
