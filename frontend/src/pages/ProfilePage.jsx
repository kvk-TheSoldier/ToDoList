import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, LogOut, ArrowLeft, ClipboardPen, ShieldCheck, BarChart2 } from "lucide-react";

function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [taskStats, setTaskStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    // Retrieve user profile from local storage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setProfile(JSON.parse(storedUser));
    } else {
      navigate("/login");
      return;
    }

    // Fetch tasks to calculate stats
    const fetchStats = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/tasks", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        if (response.ok) {
          const tasks = await response.json();
          const stats = tasks.reduce(
            (acc, task) => {
              acc.total++;
              if (task.status === "Pending") acc.pending++;
              else if (task.status === "In Progress") acc.inProgress++;
              else if (task.status === "Completed") acc.completed++;
              return acc;
            },
            { total: 0, pending: 0, inProgress: 0, completed: 0 }
          );
          setTaskStats(stats);
        }
      } catch (err) {
        console.error("Error fetching stats:", err);
      }
    };

    fetchStats();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-radial from-gray-950 via-gray-900 to-black text-white p-4 sm:p-8 flex flex-col items-center">
      
      {/* Header Back Button */}
      <div className="w-full max-w-2xl flex justify-between items-center mb-8">
        <Link
          to="/"
          className="flex items-center gap-2 px-4 py-2 bg-gray-900/60 border border-gray-800 rounded-xl hover:bg-gray-800 text-gray-300 transition duration-300"
        >
          <ArrowLeft size={18} />
          <span>Back to Board</span>
        </Link>
        <span className="text-sm text-gray-500 font-mono">Workspace Settings</span>
      </div>

      <div className="w-full max-w-2xl bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
        <div className="absolute top-0 right-0 p-6">
          <span className="flex items-center gap-1 text-xs px-2.5 py-1 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full font-medium">
            <ShieldCheck size={14} /> Active Session
          </span>
        </div>

        {/* Profile Card Info */}
        <div className="flex flex-col sm:flex-row items-center gap-6 pb-8 border-b border-gray-800">
          <div className="w-24 h-24 bg-gradient-to-tr from-purple-600 to-yellow-500 rounded-2xl flex items-center justify-center text-white text-3xl font-extrabold shadow-lg">
            {profile.username.substring(0, 2).toUpperCase()}
          </div>
          <div className="text-center sm:text-left">
            <h2 className="text-3xl font-bold tracking-tight">{profile.username}</h2>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-400 mt-2">
              <Mail size={16} />
              <span>{profile.email}</span>
            </div>
          </div>
        </div>

        {/* Workspace Statistics */}
        <div className="py-8">
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-6">
            <BarChart2 className="text-purple-400" size={20} />
            <span>Workspace Statistics</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-gray-950/40 border border-gray-800 p-4 rounded-2xl text-center">
              <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider block">Total Tasks</span>
              <span className="text-3xl font-bold mt-2 block text-white">{taskStats.total}</span>
            </div>
            <div className="bg-yellow-500/5 border border-yellow-500/15 p-4 rounded-2xl text-center">
              <span className="text-xs text-yellow-500/60 font-semibold uppercase tracking-wider block">Pending</span>
              <span className="text-3xl font-bold mt-2 block text-yellow-500">{taskStats.pending}</span>
            </div>
            <div className="bg-blue-500/5 border border-blue-500/15 p-4 rounded-2xl text-center">
              <span className="text-xs text-blue-400/60 font-semibold uppercase tracking-wider block">In Progress</span>
              <span className="text-3xl font-bold mt-2 block text-blue-400">{taskStats.inProgress}</span>
            </div>
            <div className="bg-green-500/5 border border-green-500/15 p-4 rounded-2xl text-center">
              <span className="text-xs text-green-400/60 font-semibold uppercase tracking-wider block">Completed</span>
              <span className="text-3xl font-bold mt-2 block text-green-400">{taskStats.completed}</span>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="pt-6 border-t border-gray-800 flex justify-end">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-3 bg-red-950/40 hover:bg-red-900/40 border border-red-500/20 text-red-300 hover:text-red-200 font-medium rounded-xl transition duration-300 cursor-pointer"
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>

      </div>
    </div>
  );
}

export default ProfilePage;
