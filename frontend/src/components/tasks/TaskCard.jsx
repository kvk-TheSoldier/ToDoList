import { useState } from "react";
import {
  EllipsisVertical,
  NotebookText,
  CircleCheckBig,
  Clock3,
  LoaderCircle,
} from "lucide-react";

function TaskCard({ task, onDeleteTask, onEditTask, onStatusChange,onToggleForm}) {
  const [open, setOpen] = useState(false);

  const renderStatusIcon = (status) => {
    switch (status) {
      case "Completed":
        return (
          <CircleCheckBig
            className="inline-block text-green-600 ml-2"
            size={18}
          />
        );

      case "Pending":
        return (
          <Clock3
            className="inline-block text-yellow-600 ml-2"
            size={18}
          />
        );

      case "In Progress":
        return (
          <LoaderCircle
            className="inline-block text-blue-600 ml-2 animate-spin"
            size={18}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div
      className="
        bg-yellow-100
        shadow-md
        rounded-lg
        p-4
        mb-4
        border border-yellow-300
        hover:shadow-lg
        transition
      "
    >
      {/* Header */}
      <div
        className="
          relative mb-2
          border border-yellow-300
          rounded-md
          bg-yellow-50
          p-2
        "
      >
        <NotebookText className="absolute left-2 top-2 text-gray-700" />

        {/* Title */}
        <textarea
          readOnly
          value={task.title}
          className="
            w-full
            text-lg
            font-semibold
            text-gray-800
            text-center
            px-8
            break-words
            whitespace-normal
            resize-none
            max-h-20
            overflow-y-auto
            bg-transparent
            border-none
            focus:outline-none
            focus:ring-0
            scrollbar-none
          "
        />

        <div className="absolute right-2 top-2">
          <EllipsisVertical
            className="cursor-pointer text-gray-600 hover:text-gray-800"
            onClick={() => setOpen(!open)}
          />

          {open && (
            <ul
              className="
                absolute right-0 mt-2 w-28
                bg-white text-gray-700
                rounded-md shadow-lg
                border border-gray-200
                z-10
              "
            >
              <li
                onClick={() => {
                  onEditTask(task._id);
                  setOpen(false);
                }}
                className="px-3 py-2 cursor-pointer hover:bg-gray-100"
              >
                Edit
              </li>

              <li
                onClick={() => {
                  onDeleteTask(task._id);
                  setOpen(false);
                }}
                className="px-3 py-2 cursor-pointer hover:bg-gray-100"
              >
                Delete
              </li>
            </ul>
          )}
        </div>
      </div>

      {/* Description */}
      <textarea
        readOnly
        value={task.description}
        className="
          w-full
          text-gray-700
          mb-2
          break-words
          whitespace-normal
          resize-none
          min-h-16
          max-h-28
          overflow-y-auto
          bg-transparent
          border-none
          focus:outline-none
          focus:ring-0
          scrollbar-none
        "
      />

      {/* Status */}
      <p className="text-sm text-gray-600 mb-3 flex items-center">
        Status: {task.status}
        {renderStatusIcon(task.status)}
      </p>

      {/* Status Selector */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <select
            value={task.status}
            onChange={(e) => onStatusChange(task._id, e.target.value)}
            className="
              w-full
              px-2 py-1
              border border-gray-300
              rounded-md
              focus:outline-none
              focus:ring-2
              focus:ring-purple-500
            "
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;