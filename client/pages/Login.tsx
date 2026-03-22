import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/Button";
import { Mail, Lock, User, ChefHat } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("manager");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      // Role-based navigation
      const routes: Record<string, string> = {
        manager: "/manager",
        attendant: "/attendant",
        kitchen: "/kitchen",
        inventory: "/inventory",
        customer: "/customer",
      };

      setIsLoading(false);
      navigate(routes[role]);
    }, 500);
  };

  const roles = [
    { value: "manager", label: "Manager", icon: "📊" },
    { value: "attendant", label: "Attendant", icon: "👔" },
    { value: "kitchen", label: "Kitchen Staff", icon: "👨‍🍳" },
    { value: "inventory", label: "Inventory Incharge", icon: "📦" },
    { value: "customer", label: "Customer", icon: "👥" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2 animate-pulse" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo Section */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-3">
            <ChefHat className="w-10 h-10 text-primary" />
            <h1 className="text-4xl font-bold text-white">RestroAI</h1>
          </div>
          <p className="text-slate-300 font-medium">Restaurant Management System</p>
        </div>

        {/* Login Form Card */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-white/20 animate-slide-up">
          <h2 className="text-2xl font-bold text-slate-900 mb-1">Welcome Back</h2>
          <p className="text-slate-500 text-sm mb-6">Sign in to your account</p>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-3 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-lg bg-slate-50 hover:bg-white focus:bg-white focus:ring-2 focus:ring-primary focus:ring-offset-0 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>
              <div className="relative group">
                <Lock className="absolute left-4 top-3 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-lg bg-slate-50 hover:bg-white focus:bg-white focus:ring-2 focus:ring-primary focus:ring-offset-0 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Select Role
              </label>
              <div className="relative group">
                <User className="absolute left-4 top-3 text-slate-400 group-focus-within:text-primary transition-colors z-10" size={20} />
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-lg bg-slate-50 hover:bg-white focus:bg-white focus:ring-2 focus:ring-primary focus:ring-offset-0 focus:border-transparent appearance-none transition-all"
                >
                  {roles.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.icon} {r.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-4 top-3 text-slate-400">
                  ▼
                </div>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-8 bg-primary hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Demo Info */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <p className="text-xs text-slate-600 text-center">
              <span className="font-semibold">Demo Mode:</span> Use any email/password
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-slate-400 text-xs mt-6">
          © 2024 RestroAI. All rights reserved.
        </p>
      </div>
    </div>
  );
}
