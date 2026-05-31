import { useState } from "react";
import { Trash2, Pencil, Check, X } from "lucide-react";

const TaskCard = ({ task, onToggle, onDelete, onEdit }) => {
  const [editing, setEditing] = useState(false);
  const [editVal, setEditVal] = useState(task.title);

  const handleSave = () => {
    if (editVal.trim() && editVal !== task.title) {
      onEdit(task._id, editVal.trim());
    }
    setEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setEditVal(task.title);
      setEditing(false);
    }
  };

  return (
    <div className="group flex items-center gap-3 bg-card border border-white/5 rounded-xl px-4 py-3.5 hover:border-white/10 transition-all duration-200 animate-slide-in">
      {/* checkbox */}
      <button
        onClick={() => onToggle(task._id, !task.completed)}
        className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-all duration-200 ${
          task.completed
            ? "bg-success border-success"
            : "border-white/20 hover:border-success"
        }`}
      >
        {task.completed && (
          <Check size={11} className="text-ink" strokeWidth={3} />
        )}
      </button>

      {editing ? (
        <input
          autoFocus
          value={editVal}
          onChange={(e) => setEditVal(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSave}
          className="flex-1 bg-transparent text-paper text-sm outline-none border-b border-accent pb-0.5"
        />
      ) : (
        <span
          className={`flex-1 text-sm font-body transition-all ${
            task.completed ? "line-through text-muted" : "text-paper"
          }`}
        >
          {task.title}
        </span>
      )}

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {editing ? (
          <>
            <button
              onClick={handleSave}
              className="p-1.5 rounded-lg hover:bg-success/10 text-success transition-colors"
            >
              <Check size={14} />
            </button>
            <button
              onClick={() => {
                setEditVal(task.title);
                setEditing(false);
              }}
              className="p-1.5 rounded-lg hover:bg-accent/10 text-muted hover:text-accent transition-colors"
            >
              <X size={14} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setEditing(true)}
              className="p-1.5 rounded-lg hover:bg-white/5 text-muted hover:text-paper transition-colors"
            >
              <Pencil size={14} />
            </button>
            <button
              onClick={() => onDelete(task._id)}
              className="p-1.5 rounded-lg hover:bg-accent/10 text-muted hover:text-accent transition-colors"
            >
              <Trash2 size={14} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
