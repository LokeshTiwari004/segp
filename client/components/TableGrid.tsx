import React from "react";
import { Users, Check, Clock, AlertCircle } from "lucide-react";

interface Table {
  id: number;
  status: "available" | "occupied" | "reserved";
  number: number;
  capacity: number;
}

interface TableGridProps {
  tables: Table[];
  onTableClick: (table: Table) => void;
}

export const TableGrid = ({ tables, onTableClick }: TableGridProps) => {
  const statusConfig = {
    available: {
      bg: "bg-gradient-to-br from-success/10 to-success/5",
      border: "border-success/30 hover:border-success/50",
      badge: "bg-success/20 text-success",
      icon: Check,
      label: "Available",
      action: "Tap to assign",
      textColor: "text-success",
    },
    occupied: {
      bg: "bg-gradient-to-br from-danger/10 to-danger/5",
      border: "border-danger/30 hover:border-danger/50",
      badge: "bg-danger/20 text-danger",
      icon: AlertCircle,
      label: "Occupied",
      action: "View order",
      textColor: "text-danger",
    },
    reserved: {
      bg: "bg-gradient-to-br from-warning/10 to-warning/5",
      border: "border-warning/30 hover:border-warning/50",
      badge: "bg-warning/20 text-warning",
      icon: Clock,
      label: "Reserved",
      action: "Reserved",
      textColor: "text-warning",
    },
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {tables.map((table) => {
        const config = statusConfig[table.status];
        const Icon = config.icon;

        return (
          <button
            key={table.id}
            onClick={() => onTableClick(table)}
            className={`p-5 rounded-xl border-2 transition-all duration-200 transform hover:scale-105 active:scale-95 ${
              config.bg
            } ${config.border} shadow-sm hover:shadow-md group cursor-pointer`}
          >
            <div className="text-center">
              {/* Status Indicator */}
              <div className={`flex items-center justify-center gap-1.5 mb-3`}>
                <div className="relative">
                  <div className={`text-2xl font-bold ${config.textColor}`}>
                    {table.number}
                  </div>
                  <div className={`absolute -top-2 -right-2 w-3 h-3 rounded-full ${config.textColor} bg-current animate-pulse`} />
                </div>
              </div>

              {/* Status Badge */}
              <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${config.badge} text-xs font-bold mb-3`}>
                <Icon size={14} />
                <span>{config.label}</span>
              </div>

              {/* Capacity */}
              <div className="flex items-center justify-center gap-1 text-slate-600 text-xs mb-3">
                <Users size={14} />
                <span className="font-medium">{table.capacity} seats</span>
              </div>

              {/* Action Text */}
              <p className={`text-xs font-bold ${config.textColor} group-hover:underline transition-all`}>
                {config.action}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
};
