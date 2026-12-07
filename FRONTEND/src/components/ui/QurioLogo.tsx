
type QurioLogoProps = {
  className?: string;
};

export default function QurioLogo({ className = "" }: QurioLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M29.2 10.8C34.3 15.9 34.3 24.1 29.2 29.2C24.1 34.3 15.9 34.3 10.8 29.2C5.7 24.1 5.7 15.9 10.8 10.8C15.9 5.7 24.1 5.7 29.2 10.8Z"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeDasharray="76 14"
          transform="rotate(-35 20 20)"
        />
        <path
          d="M22 22L33 33"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>

      <span className="font-display text-[25px] font-extrabold tracking-[-1.5px] text-ink">
        QURIO
      </span>
    </div>
  );
}
