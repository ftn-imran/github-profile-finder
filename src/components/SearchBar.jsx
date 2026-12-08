import { useState } from "react";

export default function SearchBar({ onSearch, error, clearError, isLoading }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      onSearch(query);
    }
  };

  const handleChange = (e) => {
    setQuery(e.target.value);
    if (error) clearError();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative bg-[#fefefe] dark:bg-[#1e2a47] rounded-[15px] shadow-custom dark:shadow-none flex items-center justify-between p-2 md:p-2.5 w-full"
    >
      <div className="flex items-center flex-1 pl-2.5 md:pl-5 gap-3 md:gap-5">
        {/* Sharp Search Icon */}
        <svg
          className="w-6 h-6 text-[#0079ff] shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Search GitHub username..."
          className="w-full bg-transparent border-none outline-none text-[13px] md:text-[18px] text-[#2b3442] dark:text-white placeholder:text-[#4b6a9b] dark:placeholder:text-white placeholder:tracking-[-0.5px]"
        />
      </div>

      <div className="flex items-center gap-3 md:gap-6 shrink-0">
        {error && (
          <span className="text-[#f74646] font-bold text-[13px] md:text-[15px] whitespace-nowrap">
            No results
          </span>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="min-w-[84px] py-3 px-4 md:py-3.5 md:px-7 bg-[#0079ff] hover:bg-[#60abff] active:scale-[0.975] disabled:opacity-60 text-white font-bold text-[14px] md:text-[16px] rounded-[10px] transition-all cursor-pointer"
        >
          {isLoading ? "..." : "Search"}
        </button>
      </div>
    </form>
  );
}