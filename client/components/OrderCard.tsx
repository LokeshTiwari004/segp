import { Button } from "./Button";
import { Card } from "./Card";
import { ChefHat, Check } from "lucide-react";

interface OrderCardProps {
  orderId: number;
  tableNumber?: number;
  items: string[];
  status: "pending" | "preparing" | "ready";
  time?: string;
  onStart?: () => void;
  onComplete?: () => void;
}

export const OrderCard = ({
  orderId,
  tableNumber,
  items,
  status,
  time,
  onStart,
  onComplete,
}: OrderCardProps) => {
  const statusColors = {
    pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
    preparing: "bg-blue-100 text-blue-800 border-blue-300",
    ready: "bg-green-100 text-green-800 border-green-300",
  };

  return (
    <Card className="border-l-4 border-l-blue-500">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Order #{orderId}</h3>
          {tableNumber && (
            <p className="text-sm text-slate-500">Table {tableNumber}</p>
          )}
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold border ${
            statusColors[status]
          }`}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        {items.map((item, idx) => (
          <p key={idx} className="text-sm text-slate-600">
            • {item}
          </p>
        ))}
      </div>

      {time && <p className="text-xs text-slate-400 mb-4">⏱️ {time}</p>}

      <div className="flex gap-2">
        {status === "pending" && onStart && (
          <Button
            variant="primary"
            size="sm"
            onClick={onStart}
            className="flex-1"
          >
            <ChefHat size={16} />
            Start
          </Button>
        )}
        {status === "preparing" && onComplete && (
          <Button
            variant="success"
            size="sm"
            onClick={onComplete}
            className="flex-1"
          >
            <Check size={16} />
            Complete
          </Button>
        )}
        {status === "ready" && (
          <Button variant="success" size="sm" disabled className="flex-1">
            <Check size={16} />
            Ready
          </Button>
        )}
      </div>
    </Card>
  );
};
