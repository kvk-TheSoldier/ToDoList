import React from "react";
import { Link } from "react-router-dom";
import { ClipboardPen, User } from "lucide-react";
import SearchBar from "../dashboard/SearhBar";
import FilterBar from "../dashboard/FilterBar";

function Navbar({ searchText, onSearchChange, filterType, onFilterChange }) {
  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-gray-900 text-white shadow-md">
      
      {/* Left - Home */}
      <Link to="/" className="flex items-center gap-2 cursor-pointer hover:opacity-80 text-white no-underline">
        <ClipboardPen size={20} className="text-purple-400" />
        <span className="font-semibold text-lg bg-gradient-to-r from-purple-400 to-yellow-300 bg-clip-text text-transparent">
          My Tasks
        </span>
      </Link>

      {/* Middle - Search */}
      <div className="flex items-center">
        <SearchBar
          searchText={searchText}
          onSearchChange={onSearchChange}
        />
      </div>

      {/* Filter */}
      <div className="flex items-center">
        <FilterBar
          filterType={filterType}
          onFilterChange={onFilterChange}
        />
      </div>

      {/* Right - User */}
      <Link to="/profile" className="flex items-center cursor-pointer hover:opacity-80 text-gray-300 hover:text-white transition">
        <User size={22} />
      </Link>
    </nav>
  );
}

export default Navbar;