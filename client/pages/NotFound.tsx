import { useNavigate } from "react-router-dom";
import { Button } from "@/components/Button";
import { Home } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold text-blue-400 mb-4">404</div>
        <h1 className="text-3xl font-bold text-white mb-2">Page Not Found</h1>
        <p className="text-slate-400 mb-8">
          Sorry, the page you're looking for doesn't exist.
        </p>
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigate("/login")}
          className="w-full"
        >
          <Home size={18} />
          Back to Login
        </Button>
      </div>
    </div>
  );
}
