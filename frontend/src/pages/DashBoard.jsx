import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TaskList from "../components/tasks/TaskList";
import TaskForm from "../components/tasks/TaskForm";
import Navbar from "../components/layout/Navbar";
import SortDropdown from "../components/dashboard/SortDropdown";
import { Plus, Funnel, Loader2 } from "lucide-react";

function Dashboard() {
  const [taskList, setTaskList] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [sortType, setSortType] = useState("newest");
  const [openForm, setOpenForm] = useState(false);
  const [openSort, setOpenSort] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // Fetch all tasks from backend
  const fetchTasks = async () => {
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          // Token expired or invalid
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }
        throw new Error("Failed to fetch tasks");
      }

      const data = await response.json();
      setTaskList(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [token, navigate]);

  // Add Task API Call
  const handleAddTask = async (taskData) => {
    try {
      const response = await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: taskData.title,
          description: taskData.description,
          status: "Pending",
        }),
      });

      if (!response.ok) throw new Error("Failed to create task");

      const newTask = await response.json();
      setTaskList((prev) => [...prev, newTask]);
      setOpenForm(false);
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  // Delete Task API Call
  const handleDeleteTask = async (taskId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error("Failed to delete task");

      setTaskList((prev) => prev.filter((task) => task._id !== taskId));
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  // Select Task For Editing
  const handleEditTask = (taskId) => {
    const selectedTask = taskList.find((task) => task._id === taskId);
    // Map backend _id to id if necessary, or just keep selectedTask
    setEditingTask(selectedTask);
    setOpenForm(true);
  };

  // Save Changes API Call
  const handleUpdateTask = async (updatedTask) => {
    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${updatedTask._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: updatedTask.title,
          description: updatedTask.description,
          status: updatedTask.status,
        }),
      });

      if (!response.ok) throw new Error("Failed to update task");

      const data = await response.json();
      setTaskList((prev) =>
        prev.map((task) => (task._id === data._id ? data : task))
      );
      setOpenForm(false);
      setEditingTask(null);
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  // Update Status API Call
  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) throw new Error("Failed to update status");

      const data = await response.json();
      setTaskList((prev) =>
        prev.map((task) => (task._id === id ? data : task))
      );
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  // SEARCH TASKS
  const searchedTasks = taskList.filter(
    (task) =>
      task.title.toLowerCase().includes(searchText.toLowerCase()) ||
      task.description.toLowerCase().includes(searchText.toLowerCase())
  );

  // FILTER TASKS
  let filteredTasks = [...searchedTasks];
  switch (filterType) {
    case "Pending":
      filteredTasks = filteredTasks.filter((task) => task.status === "Pending");
      break;
    case "Completed":
      filteredTasks = filteredTasks.filter((task) => task.status === "Completed");
      break;
    case "In Progress":
      filteredTasks = filteredTasks.filter((task) => task.status === "In Progress");
      break;
    default:
      break;
  }

  // SORT TASKS
  const sortedTasks = [...filteredTasks];
  switch (sortType) {
    case "newest":
      sortedTasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      break;
    case "oldest":
      sortedTasks.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      break;
    case "alphabetical":
      sortedTasks.sort((a, b) => a.title.localeCompare(b.title));
      break;
    default:
      break;
  }

  const handleToggleForm = () => {
    setOpenForm(!openForm);
    if (openForm) setEditingTask(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pb-20">
      {/* Navbar with search + filter */}
      <Navbar
        searchText={searchText}
        onSearchChange={setSearchText}
        filterType={filterType}
        onFilterChange={setFilterType}
      />

      {loading ? (
        <div className="flex flex-col items-center justify-center py-32 gap-3 text-gray-500">
          <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
          <span>Loading tasks...</span>
        </div>
      ) : error ? (
        <div className="max-w-md mx-auto my-12 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-center">
          <p className="font-semibold">Error Loading Tasks</p>
          <p className="text-sm mt-1">{error}</p>
          <button
            onClick={fetchTasks}
            className="mt-3 px-4 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-lg text-sm transition"
          >
            Try Again
          </button>
        </div>
      ) : sortedTasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 text-center px-4">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-4">
            <Plus size={30} />
          </div>
          <h3 className="text-xl font-bold text-gray-800">No tasks found</h3>
          <p className="text-gray-500 text-sm mt-1 max-w-sm">
            {searchText || filterType !== "All"
              ? "Try adjusting your filters or search query to find tasks."
              : "Get started by adding your first task using the floating + button in the bottom right."}
          </p>
        </div>
      ) : (
        /* Task List */
        <TaskList
          tasks={sortedTasks}
          onDeleteTask={handleDeleteTask}
          onEditTask={handleEditTask}
          onUpdateStatus={handleUpdateStatus}
        />
      )}

      {/* Task Form Modal */}
      {openForm && (
        <TaskForm
          onAddTask={handleAddTask}
          onUpdateTask={handleUpdateTask}
          editingTask={editingTask}
          onToggleForm={handleToggleForm}
        />
      )}

      {/* Floating Action Bar */}
      <div className="fixed bottom-6 right-6 flex gap-4 z-40">
        <button
          onClick={handleToggleForm}
          className="p-4 bg-purple-600 text-white rounded-full shadow-xl hover:bg-purple-700 hover:scale-105 active:scale-95 transition cursor-pointer"
        >
          <Plus size={24} />
        </button>

        <div className="relative">
          <button
            onClick={() => setOpenSort(!openSort)}
            className="p-4 bg-yellow-500 text-white rounded-full shadow-xl hover:bg-yellow-600 hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            <Funnel size={24} />
          </button>
          {openSort && (
            <div className="absolute bottom-16 right-0">
              <SortDropdown onSortChange={(type) => {
                setSortType(type);
                setOpenSort(false);
              }} sortType={sortType} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
