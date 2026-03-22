import { User, Bell, Settings } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  title: string;
  userName?: string;
}

export const Navbar = ({ title, userName = "Admin" }: NavbarProps) => {
  const [hasNotification] = useState(true);

  return (
    <div className="h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm flex items-center justify-between px-8 sticky top-0 z-40">
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>

      <div className="flex items-center gap-4">
        {/* Notification Button */}
        <button className="relative p-2 hover:bg-slate-100 rounded-lg transition-all duration-200 group">
          <Bell size={20} className="text-slate-600 group-hover:text-slate-900" />
          {hasNotification && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-danger rounded-full animate-pulse" />
          )}
        </button>

        {/* Settings Button */}
        <button className="p-2 hover:bg-slate-100 rounded-lg transition-all duration-200 group">
          <Settings size={20} className="text-slate-600 group-hover:text-slate-900" />
        </button>

        {/* Divider */}
        <div className="w-px h-6 bg-slate-200" />

        {/* User Info */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-700 rounded-full flex items-center justify-center text-white font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-900">{userName}</p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );
};
