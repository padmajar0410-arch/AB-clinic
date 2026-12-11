export type TreatmentIconKey =
  | "rehab"
  | "implants"
  | "rct"
  | "braces"
  | "crowns"
  | "veneers"
  | "whitening"
  | "extraction"
  | "pediatric"
  | "cosmetic";

export function TreatmentVectorIcon({ icon }: { icon: TreatmentIconKey }) {
  const cls = "h-12 w-12";
  switch (icon) {
    case "rehab":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
          <path
            d="M10 24c4-6 12-9 22-9s18 3 22 9"
            stroke="#1F9B96"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M10 40c4 6 12 9 22 9s18-3 22-9"
            stroke="#1F9B96"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {[14, 23, 32, 41, 50].map((cx) => (
            <rect
              key={cx}
              x={cx - 3.5}
              y="26"
              width="7"
              height="12"
              rx="3"
              fill="#ECF8FA"
              stroke="#0A274E"
              strokeWidth="2.1"
            />
          ))}
        </svg>
      );
    case "implants":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
          <path
            d="M22 12c-3.8 0-6.5 3.2-6.5 7.5 0 4.5 2.4 8.5 5 10.5h23c2.6-2 5-6 5-10.5 0-4.3-2.7-7.5-6.5-7.5-3 0-5.4 1.4-10 1.4S25 12 22 12Z"
            stroke="#0A274E"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M24 34h16l-2.5 19c-.3 1.8-2 3-5.5 3s-5.2-1.2-5.5-3L24 34Z"
            fill="#ECF8FA"
            stroke="#1F9B96"
            strokeWidth="2.4"
          />
          <path
            d="M25 39h14M25.5 44h13M26.5 49h11"
            stroke="#0A274E"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "rct":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
          <path
            d="M21 14c-5 0-9 4.2-9 10 0 7.5 3.6 15.2 6.2 24.4.8 2.8 3.8 2.8 4.8.2l3.8-10.2c1.2-3.2 4.2-3.2 5.4 0L36 48.6c1 2.6 4 2.6 4.8-.2C43.4 39.2 47 31.5 47 24c0-5.8-4-10-9-10-3 0-5.4 1.5-8 1.5S24 14 21 14Z"
            stroke="#0A274E"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M23 22c1.2 6.5 2.4 14.5 2.2 24M37 22c-1.2 6.5-2.4 14.5-2.2 24M24 22c3.8 2 8.2 2 12 0"
            stroke="#1F9B96"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "braces":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
          {[14, 27, 40].map((x) => (
            <g key={x}>
              <path
                d={`M${x} 21c-2.5 0-4 2-4 5.5 0 4.5 1.4 9.5 2.5 14 .4 1.5 2 1.5 2.4 0l1.1-4.5 1.1 4.5c.4 1.5 2 1.5 2.4 0 1.1-4.5 2.5-9.5 2.5-14 0-3.5-1.5-5.5-4-5.5h-4Z`}
                stroke="#0A274E"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <rect
                x={x - 1}
                y={26}
                width="6"
                height="6"
                rx="1.2"
                fill="#ECF8FA"
                stroke="#1F9B96"
                strokeWidth="2"
              />
            </g>
          ))}
          <line x1="8" y1="29" x2="56" y2="29" stroke="#1F9B96" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "crowns":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
          <path
            d="M12 24c-2.8 0-4.5 2.4-4.5 6 0 4.8 1.8 10 3.2 14.8.5 1.6 2.3 1.6 2.8.1l1.8-5.2c.6-1.6 2.2-1.6 2.8 0l1.8 5.2c.5 1.5 2.3 1.5 2.8-.1 1.4-4.8 3.2-10 3.2-14.8 0-3.6-1.7-6-4.5-6-2 0-3.2 1-4.7 1s-2.7-1-4.7-1Z"
            stroke="#1F9B96"
            strokeWidth="2.2"
          />
          <path
            d="M44 24c-2.8 0-4.5 2.4-4.5 6 0 4.8 1.8 10 3.2 14.8.5 1.6 2.3 1.6 2.8.1l1.8-5.2c.6-1.6 2.2-1.6 2.8 0l1.8 5.2c.5 1.5 2.3 1.5 2.8-.1 1.4-4.8 3.2-10 3.2-14.8 0-3.6-1.7-6-4.5-6-2 0-3.2 1-4.7 1s-2.7-1-4.7-1Z"
            stroke="#1F9B96"
            strokeWidth="2.2"
          />
          <path
            d="M27 17c-3 0-5 2.5-5 6.2 0 4.6 1.8 9.2 4.2 11.4h11.6c2.4-2.2 4.2-6.8 4.2-11.4 0-3.7-2-6.2-5-6.2-2.2 0-3.4 1.1-5 1.1S29.2 17 27 17Z"
            fill="#FFFFFF"
            stroke="#0A274E"
            strokeWidth="2.4"
          />
          <rect x="27" y="34.6" width="10" height="8.5" rx="1.8" stroke="#1F9B96" strokeWidth="2.2" />
        </svg>
      );
    case "veneers":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
          <path
            d="M20 17c-4.5 0-7.5 3.6-7.5 8.8 0 6.5 2.8 13.5 5 20.5.7 2.2 3 2.2 3.8.1l2.8-7.5c.9-2.4 3.1-2.4 4 0l2.8 7.5c.8 2.1 3.1 2.1 3.8-.1 2.2-7 5-14 5-20.5 0-5.2-3-8.8-7.5-8.8-2.6 0-4.2 1.2-6.1 1.2S22.6 17 20 17Z"
            stroke="#0A274E"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M36 16c-3.5 0-5.8 2.6-5.8 6.5 0 4.8 1.5 9.2 3.8 12.2 2.2 2.8 6.8 2.8 9 0 2.3-3 3.8-7.4 3.8-12.2 0-3.9-2.3-6.5-5.8-6.5-1.5 0-2.5.7-2.5.7s-1-.7-2.5-.7Z"
            fill="#ECF8FA"
            stroke="#1F9B96"
            strokeWidth="2.4"
          />
          <path d="M47 11l1.2 2.8 2.8 1.2-2.8 1.2L47 19l-1.2-2.8L43 15l2.8-1.2L47 11Z" fill="#1F9B96" />
        </svg>
      );
    case "whitening":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
          <path
            d="M24 16c-4.5 0-8 3.8-8 9 0 6.8 3 13.8 5.2 21.5.7 2.4 3.3 2.4 4.2.2l3.3-8.6c1-2.7 3.6-2.7 4.6 0l3.3 8.6c.9 2.2 3.5 2.2 4.2-.2C43 38.8 46 31.8 46 25c0-5.2-3.5-9-8-9-2.8 0-4.8 1.3-7 1.3S26.8 16 24 16Z"
            stroke="#0A274E"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <ellipse
            cx="31"
            cy="32"
            rx="21"
            ry="7.5"
            transform="rotate(-18 31 32)"
            stroke="#1F9B96"
            strokeWidth="2.4"
          />
          <path
            d="M48 13l1.4 3.4 3.4 1.4-3.4 1.4L48 22.6l-1.4-3.4-3.4-1.4 3.4-1.4L48 13Z"
            fill="#1F9B96"
          />
        </svg>
      );
    case "extraction":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
          <path
            d="M11 45c7-6 14-7.5 21-4.5 7-3 14-1.5 21 4.5"
            stroke="#1F9B96"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <g transform="rotate(14 32 30)">
            <path
              d="M24 15c-4.2 0-7.2 3.4-7.2 8 0 5.6 2.5 11.4 4.4 17.6.6 1.9 2.8 1.9 3.6.1l2.5-6.6c.9-2.2 2.9-2.2 3.8 0l2.5 6.6c.8 1.8 3 1.8 3.6-.1 1.9-6.2 4.4-12 4.4-17.6 0-4.6-3-8-7.2-8-2.4 0-4 1-5.2 1s-2.8-1-5.2-1Z"
              fill="#FFFFFF"
              stroke="#0A274E"
              strokeWidth="2.4"
            />
          </g>
          <path d="M44 10l2 4.5M50 13l-2.5 3.5M38 11l.5 3.5" stroke="#0A274E" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "pediatric":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
          <path
            d="M23 19c-5 0-8.5 4-8.5 9.5 0 6.8 3.2 13.5 5.4 20.5.7 2.2 3.3 2.2 4.2 0l3-7.8c1-2.5 3.4-2.5 4.4 0l3 7.8c.9 2.2 3.5 2.2 4.2 0 2.2-7 5.4-13.7 5.4-20.5 0-5.5-3.5-9.5-8.5-9.5-2.8 0-4.6 1.2-6.3 1.2S25.8 19 23 19Z"
            stroke="#0A274E"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M21 19c3-4.5 9-6.5 14-4.5-2 2.5-2.5 4.5 0 5.5"
            stroke="#1F9B96"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="25" cy="29" r="1.8" fill="#0A274E" />
          <circle cx="35" cy="29" r="1.8" fill="#0A274E" />
          <path d="M26.5 33.5c2 2 5 2 7 0" stroke="#0A274E" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M48 21l4-2M49 26h4.5M48 31l3.5 2" stroke="#1F9B96" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "cosmetic":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
          <path
            d="M21 17c-5 0-8.5 4-8.5 9.5 0 7 3.2 14 5.5 22 .7 2.4 3.4 2.4 4.3.2l3.4-9c1.1-2.8 3.6-2.8 4.7 0l3.4 9c.9 2.2 3.6 2.2 4.3-.2 2.3-8 5.5-15 5.5-22 0-5.5-3.5-9.5-8.5-9.5-2.8 0-4.8 1.4-7.1 1.4S23.8 17 21 17Z"
            stroke="#0A274E"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M23 29c2.5 3.2 7.5 3.2 10 0"
            stroke="#0A274E"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M47 12l1.6 3.8L52.5 17.5l-3.9 1.6L47 23l-1.6-3.9-3.9-1.6 3.9-1.7L47 12ZM53 24l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1 1-2.2Z"
            fill="#1F9B96"
          />
        </svg>
      );
  }
}
