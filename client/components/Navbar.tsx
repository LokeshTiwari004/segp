import { User, Bell } from "lucide-react";

interface NavbarProps {
  title: string;
  userName?: string;
}

export const Navbar = ({ title, userName = "Admin" }: NavbarProps) => {
  return (
    <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
      <h2 className="text-xl font-semibold text-slate-800">{title}</h2>
      <div className="flex items-center gap-6">
        <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
          <Bell size={20} className="text-slate-600" />
        </button>
        <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
            <User size={20} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-800">{userName}</p>
            <p className="text-xs text-slate-500">Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
};
