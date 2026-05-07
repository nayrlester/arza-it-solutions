
export function SectionWave({
  fill,
  flip = false,
  className = "",
}: {
  fill: string;
  /** Mirror the curve for variety between sections */
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative -mt-px w-full overflow-hidden leading-[0] ${className}`}
      aria-hidden="true"
    >
      <svg
        className="block h-12 w-[110%] max-w-none md:h-[4.25rem] lg:h-24"
        style={{ marginLeft: "-5%" }}
        viewBox="0 0 1440 54"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {flip ? (
          <path
            fill={fill}
            d="M0,54 L0,18 C240,42 480,6 720,22 C960,38 1200,10 1440,26 L1440,54 Z"
          />
        ) : (
          <path
            fill={fill}
            d="M0,0 L0,28 C320,6 640,48 960,24 C1180,6 1320,18 1440,8 L1440,54 L0,54 Z"
          />
        )}
      </svg>
    </div>
  );
}
