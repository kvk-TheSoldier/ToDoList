import React from "react";
import { Search } from "lucide-react";

function SearchBar({ searchText, onSearchChange }) {
  return (
    <div className="flex items-center w-72 px-3 py-1.5 bg-white rounded-xl border border-gray-200">
      <Search className="w-4 h-4 text-gray-500 mr-2" />

      <input
        type="text"
        placeholder="Search Tasks..."
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400"
      />
    </div>
  );
}

export default SearchBar;