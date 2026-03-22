import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, ChefHat, Package, LogOut } from "lucide-react";

interface SidebarProps {
  role?: string;
}

export const Sidebar = ({ role = "manager" }: SidebarProps) => {
  const location = useLocation();

  const menuItems = {
    manager: [
      { label: "Dashboard", path: "/manager", icon: LayoutDashboard },
      { label: "Orders", path: "/manager", icon: LayoutDashboard },
      { label: "Reports", path: "/manager", icon: LayoutDashboard },
    ],
    attendant: [
      { label: "Floor Map", path: "/attendant", icon: Users },
      { label: "Orders", path: "/attendant/order", icon: LayoutDashboard },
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
    <div className="w-60 bg-slate-900 text-white h-screen flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold">RestroAI</h1>
        <p className="text-xs text-slate-400 mt-1">Management System</p>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path}>
              <div
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <Link to="/login">
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors">
            <LogOut size={20} />
            <span>Logout</span>
          </div>
        </Link>
      </div>
    </div>
  );
};
