import React from "react";
import { Users } from "lucide-react";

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
  const statusColors = {
    available: "bg-green-100 border-green-300 hover:bg-green-200",
    occupied: "bg-red-100 border-red-300 hover:bg-red-200",
    reserved: "bg-yellow-100 border-yellow-300 hover:bg-yellow-200",
  };

  const statusTextColors = {
    available: "text-green-800",
    occupied: "text-red-800",
    reserved: "text-yellow-800",
  };

  return (
    <div className="grid grid-cols-3 gap-6">
      {tables.map((table) => (
        <button
          key={table.id}
          onClick={() => onTableClick(table)}
          className={`p-6 rounded-lg border-2 transition-all transform hover:scale-105 cursor-pointer ${
            statusColors[table.status]
          }`}
        >
          <div className="text-center">
            <div className="text-4xl font-bold mb-2 text-slate-800">
              {table.number}
            </div>
            <div className={`text-sm font-semibold mb-3 ${statusTextColors[table.status]}`}>
              {table.status.charAt(0).toUpperCase() + table.status.slice(1)}
            </div>
            <div className="flex items-center justify-center gap-1 text-slate-600 text-xs">
              <Users size={14} />
              <span>{table.capacity} seats</span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};
