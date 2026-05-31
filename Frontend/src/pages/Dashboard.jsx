import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import toast from "react-hot-toast";
import TaskCard from "../components/TaskCard";
import { Plus, ListTodo, CheckCheck, Clock, Search } from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTask, setNewTask] = useState("");
  const [adding, setAdding] = useState(false);
  const [filter, setFilter] = useState("all"); // all | pending | done
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks?limit=100");
      setTasks(res.data.tasks);
    } catch {
      toast.error("Could not load tasks");
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return toast.error("Task title cannot be empty");

    setAdding(true);
    try {
      const res = await api.post("/tasks", { title: newTask.trim() });
      setTasks([res.data.task, ...tasks]);
      setNewTask("");
      toast.success("Task added!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error adding task");
    } finally {
      setAdding(false);
    }
  };

  const handleToggle = async (id, completed) => {
    try {
      const res = await api.put(`/tasks/${id}`, { completed });
      setTasks(tasks.map((t) => (t._id === id ? res.data.task : t)));
      toast.success(completed ? "Task completed! ✓" : "Marked as pending");
    } catch {
      toast.error("Error updating task");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
      toast.success("Task deleted");
    } catch {
      toast.error("Error deleting task");
    }
  };

  const handleEdit = async (id, title) => {
    try {
      const res = await api.put(`/tasks/${id}`, { title });
      setTasks(tasks.map((t) => (t._id === id ? res.data.task : t)));
      toast.success("Task updated");
    } catch {
      toast.error("Error updating task");
    }
  };

  // filter + search logic
  const filteredTasks = tasks
    .filter((t) => {
      if (filter === "pending") return !t.completed;
      if (filter === "done") return t.completed;
      return true;
    })
    .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));

  const totalTasks = tasks.length;
  const doneTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - doneTasks;

  const filterBtns = [
    { key: "all", label: "All", count: totalTasks, icon: ListTodo },
    { key: "pending", label: "Pending", count: pendingTasks, icon: Clock },
    { key: "done", label: "Done", count: doneTasks, icon: CheckCheck },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* greeting */}
      <div className="mb-8 animate-fade-in">
        <h1 className="font-display text-3xl font-bold text-paper">My Tasks</h1>
        <p className="text-muted text-sm mt-1">
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: "Total", val: totalTasks, color: "text-paper" },
          { label: "Pending", val: pendingTasks, color: "text-yellow-400" },
          { label: "Done", val: doneTasks, color: "text-success" },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-card border border-white/5 rounded-xl p-4 text-center"
          >
            <p className={`font-display text-2xl font-bold ${s.color}`}>
              {s.val}
            </p>
            <p className="text-muted text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* add task form */}
      <form onSubmit={handleAddTask} className="flex gap-2 mb-6">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 bg-card border border-white/10 rounded-xl px-4 py-2.5 text-paper text-sm font-body placeholder-white/20 focus:outline-none focus:border-accent/40 transition-colors"
        />
        <button
          type="submit"
          disabled={adding}
          className="bg-accent hover:bg-accent/90 disabled:opacity-50 text-white px-4 py-2.5 rounded-xl flex items-center gap-1.5 text-sm font-medium transition-all"
        >
          {adding ? (
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Plus size={16} />
          )}
          Add
        </button>
      </form>

      {/* search */}
      <div className="relative mb-4">
        <Search
          size={14}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks..."
          className="w-full bg-card border border-white/5 rounded-xl pl-9 pr-4 py-2.5 text-paper text-sm font-body placeholder-white/20 focus:outline-none focus:border-white/20 transition-colors"
        />
      </div>

      {/* filter tabs */}
      <div className="flex gap-2 mb-5">
        {filterBtns.map(({ key, label, count, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filter === key
                ? "bg-accent text-white"
                : "bg-card text-muted border border-white/5 hover:border-white/15"
            }`}
          >
            <Icon size={12} />
            {label}
            <span
              className={`text-xs px-1.5 py-0.5 rounded-md ${filter === key ? "bg-white/20" : "bg-white/5"}`}
            >
              {count}
            </span>
          </button>
        ))}
      </div>

      {/* task list */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-14 bg-card border border-white/5 rounded-xl animate-pulse"
            />
          ))}
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="text-center py-16 text-muted">
          <p className="text-4xl mb-3">📋</p>
          <p className="font-body text-sm">
            {search
              ? "No matching tasks found"
              : filter === "done"
                ? "No completed tasks yet"
                : "No tasks yet — add one above!"}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
