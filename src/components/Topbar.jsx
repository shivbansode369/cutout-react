export default function Topbar() {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
            <path
              d="M9.5 9.5L20 20M14.5 14.5L20 4M4 4l7 7M4 20l7-7"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="6.5" cy="6.5" r="2" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="6.5" cy="17.5" r="2" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </span>
        Cutout
      </div>
    </header>
  );
}
