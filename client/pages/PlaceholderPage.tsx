import { useNavigate } from "react-router-dom";
import { Button } from "@/components/Button";
import { Home } from "lucide-react";

export default function PlaceholderPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-4">🚀</div>
        <h1 className="text-3xl font-bold text-white mb-2">Coming Soon</h1>
        <p className="text-slate-400 mb-6">
          This page is under development. Continue building the app by sending more prompts!
        </p>
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigate("/")}
          className="w-full"
        >
          <Home size={18} />
          Back to Login
        </Button>
      </div>
    </div>
  );
}
