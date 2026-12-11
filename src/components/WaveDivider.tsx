export function WaveDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative -mt-20 w-full overflow-hidden leading-none sm:-mt-24 lg:-mt-28"
    >
      <svg
        viewBox="0 0 1440 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block h-[72px] w-full sm:h-[96px] lg:h-[120px]"
      >
        {/* Layer 1: Logo Medical Teal */}
        <path
          d="M0 78C260 18 520 12 780 54C1040 96 1260 92 1440 36V130H0V78Z"
          fill="#1F9B96"
          fillOpacity="0.9"
        />
        {/* Layer 2: Logo Card Deep Navy */}
        <path
          d="M0 92C280 34 590 36 880 72C1120 102 1300 94 1440 56V130H0V92Z"
          fill="#0E325E"
          fillOpacity="0.95"
        />
        {/* Layer 3: Logo Primary Midnight Navy */}
        <path
          d="M0 104C320 58 640 58 960 88C1180 109 1330 104 1440 78V130H0V104Z"
          fill="#0A274E"
        />
      </svg>
    </div>
  );
}
