function Button({ label, onClick, taskId }) {
  return (
    <button
      onClick={() => onClick(taskId)}
      className="
        px-3 py-2
        rounded-md
        text-sm font-medium
        bg-gray-700 text-white
        hover:bg-gray-600
        focus:outline-none focus:ring-2 focus:ring-purple-500
        transition
      "
    >
      {label}
    </button>
  );
}
export default Button;
