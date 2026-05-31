import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { LogOut, CheckSquare } from "lucide-react";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <nav className="bg-card border-b border-white/5 px-6 h-14 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <CheckSquare size={20} className="text-accent" />
        <span className="font-display font-bold text-lg text-paper tracking-tight">
          Task<span className="text-accent">Flow</span>
        </span>
      </div>

      {user && (
        <div className="flex items-center gap-4">
          <span className="text-muted text-sm font-body hidden sm:block">
            Hey, <span className="text-paper font-medium">{user.name.split(" ")[0]}</span> 👋
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors duration-200"
          >
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
