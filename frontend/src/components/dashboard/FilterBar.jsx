import { useState } from "react";
import { List } from "lucide-react";

function FilterBar({ filterType, onFilterChange }) {
  const [open, setOpen] = useState(false);

  // All filter options
  const options = ["All", "Pending", "Completed", "In Progress"];

  return (
    <div className="relative">
      {/* Icon button (visible on small screens) */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 px-3 py-2 rounded-md bg-gray-700 text-white hover:bg-gray-600 md:hidden"
      >
        <List size={18} />
        <span>{filterType}</span>
      </button>

      {/* Dropdown list (only shows when open on small screens) */}
      {open && (
        <ul className="absolute mt-3 w-40 bg-gray-800 text-white rounded-md shadow-lg md:hidden z-50">
          {options.map((option) => (
            <li
              key={option}
              onClick={() => {
                onFilterChange(option); // update filter
                setOpen(false);         // close dropdown
              }}
              className="px-3 py-2 cursor-pointer hover:bg-gray-700"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
      {/* Normal horizontal buttons (visible on medium+ screens) */}
      <div className="hidden md:flex gap-2">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onFilterChange(option)}
            className="px-3 py-2 rounded-md text-sm font-medium bg-gray-700 text-white hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
export default FilterBar;
