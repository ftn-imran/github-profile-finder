export default function Navbar({ darkMode, toggleTheme }) {
  return (
    <header className="flex justify-between items-center w-full gap-2">
      <h1 className="text-[18px] md:text-[26px] font-bold text-[#2b3442] dark:text-white tracking-tight">
        GitHub Profile Finder
      </h1>

      <button
        onClick={toggleTheme}
        type="button"
        className="flex items-center gap-3 md:gap-4 tracking-[2.5px] text-[13px] font-bold text-[#4b6a9b] dark:text-white hover:text-[#222731] dark:hover:text-[#90a4d4] transition-colors cursor-pointer shrink-0"
      >
        <span>{darkMode ? "LIGHT" : "DARK"}</span>
        {darkMode ? (
          /* Clean Sun Icon */
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="4" fill="currentColor" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        ) : (
          /* Clean Crescent Moon Icon */
          <svg
            className="w-5 h-5 fill-current"
            viewBox="0 0 24 24"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        )}
      </button>
    </header>
  );
}