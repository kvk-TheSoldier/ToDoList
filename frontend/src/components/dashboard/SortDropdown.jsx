
function SortDropdown({ sortType, onSortChange }) {
  const buttonClass =
    "block w-full px-4 py-2 text-left transition-colors";

  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg shadow-lg overflow-hidden min-w-44">
      <button
        onClick={() => onSortChange("newest")}
        className={`${buttonClass} ${
          sortType === "newest"
            ? "bg-yellow-400 text-yellow-900 font-medium"
            : "hover:bg-yellow-100 text-gray-700"
        }`}
      >
        Newest First
      </button>

      <button
        onClick={() => onSortChange("oldest")}
        className={`${buttonClass} ${
          sortType === "oldest"
            ? "bg-yellow-400 text-yellow-900 font-medium"
            : "hover:bg-yellow-100 text-gray-700"
        }`}
      >
        Oldest First
      </button>

      <button
        onClick={() => onSortChange("alphabetical")}
        className={`${buttonClass} ${
          sortType === "alphabetical"
            ? "bg-yellow-400 text-yellow-900 font-medium"
            : "hover:bg-yellow-100 text-gray-700"
        }`}
      >
        Alphabetical
      </button>
    </div>
  );
}
export default SortDropdown;