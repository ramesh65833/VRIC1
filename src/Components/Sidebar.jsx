import { NavLink } from "react-router-dom";
import { LayoutDashboard, Activity, Users, Package, Mail } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="min-h-screen w-64 bg-[#0c1f14] text-white flex flex-col shadow-xl">
      {/* Logo */}
      <div className="p-6 flex items-center gap-2">
        <div className="w-4 h-4 rounded-full bg-lime-400"></div>
        <h1 className="text-xl font-bold">R-Cube</h1>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 space-y-2">
        <p className="text-xs text-gray-400 uppercase mb-3">Menu</p>

        <NavLink
          to="/"
          className={({ isActive }) =>
            `relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all group
             ${isActive ? "text-lime-400 font-semibold" : "text-gray-300 hover:text-white hover:bg-white/5"}`
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1.5 bg-lime-400 rounded-r-full"></span>
              )}
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </>
          )}
        </NavLink>
           <NavLink
          to="/triggers"
          className={({ isActive }) =>
            `relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all
             ${isActive ? "text-lime-400 font-semibold" : "text-gray-300 hover:text-white hover:bg-white/5"}`
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1.5 bg-lime-400 rounded-r-full"></span>
              )}
              <Activity size={18} />
              <span>Triggered</span>
            </>
          )}
        </NavLink>

        <NavLink
          to="/statistics"
          className={({ isActive }) =>
            `relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all
             ${isActive ? "text-lime-400 font-semibold" : "text-gray-300 hover:text-white hover:bg-white/5"}`
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1.5 bg-lime-400 rounded-r-full"></span>
              )}
              <Activity size={18} />
              <span>Statistics</span>
            </>
          )}
        </NavLink>

        <NavLink
          to="/customers"
          className={({ isActive }) =>
            `relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all
             ${isActive ? "text-lime-400 font-semibold" : "text-gray-300 hover:text-white hover:bg-white/5"}`
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1.5 bg-lime-400 rounded-r-full"></span>
              )}
              <Users size={18} />
              <span>Customers</span>
            </>
          )}
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) =>
            `relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all
             ${isActive ? "text-lime-400 font-semibold" : "text-gray-300 hover:text-white hover:bg-white/5"}`
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1.5 bg-lime-400 rounded-r-full"></span>
              )}
              <Package size={18} />
              <span>Product</span>
            </>
          )}
        </NavLink>

        <NavLink
          to="/messages"
          className={({ isActive }) =>
            `relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all
             ${isActive ? "text-lime-400 font-semibold" : "text-gray-300 hover:text-white hover:bg-white/5"}`
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1.5 bg-lime-400 rounded-r-full"></span>
              )}
              <Mail size={18} />
              <span>Messages</span>
              <span className="ml-auto text-xs bg-lime-400 text-black font-bold px-2 py-0.5 rounded-full">
                13
              </span>
            </>
          )}
        </NavLink>
      </nav>
    </aside>
  );
}
