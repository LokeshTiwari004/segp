import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, ChefHat, Package, LogOut, BarChart3, ShoppingCart } from "lucide-react";

interface SidebarProps {
  role?: string;
}

export const Sidebar = ({ role = "manager" }: SidebarProps) => {
  const location = useLocation();

  const menuItems = {
    manager: [
      { label: "Dashboard", path: "/manager", icon: LayoutDashboard },
      { label: "Orders", path: "/manager", icon: ShoppingCart },
      { label: "Reports", path: "/manager", icon: BarChart3 },
    ],
    attendant: [
      { label: "Floor Map", path: "/attendant", icon: Users },
      { label: "Orders", path: "/attendant/order", icon: ShoppingCart },
    ],
    kitchen: [
      { label: "Kitchen", path: "/kitchen", icon: ChefHat },
    ],
    inventory: [
      { label: "Inventory", path: "/inventory", icon: Package },
    ],
  };

  const items = menuItems[role as keyof typeof menuItems] || menuItems.manager;

  return (
    <div className="w-64 bg-gradient-to-b from-slate-900 to-slate-950 text-white h-screen flex flex-col border-r border-slate-800 shadow-xl">
      {/* Logo Section */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-700 rounded-lg flex items-center justify-center font-bold">
            R
          </div>
          <div>
            <h1 className="text-xl font-bold">RestroAI</h1>
            <p className="text-xs text-slate-400">Management</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path} className="block">
              <div
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden ${
                  isActive
                    ? "bg-primary text-white shadow-lg shadow-blue-500/30"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {/* Background animation */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />

                <Icon size={20} className="relative z-10" />
                <span className="relative z-10 font-medium">{item.label}</span>

                {isActive && <div className="absolute right-3 w-1.5 h-1.5 bg-white rounded-full animate-pulse" />}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Logout Section */}
      <div className="p-4 border-t border-slate-800">
        <Link to="/login">
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-all duration-200 group">
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </div>
        </Link>
      </div>
    </div>
  );
};
