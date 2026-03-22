import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/Card";
import { TableGrid } from "@/components/TableGrid";
import { tables } from "@/data/mockData";

export default function AttendantFloor() {
  const navigate = useNavigate();

  const handleTableClick = (table: any) => {
    // Navigate to order page when table is clicked
    navigate("/attendant/order", { state: { selectedTable: table } });
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar role="attendant" />
      <div className="flex-1 flex flex-col">
        <Navbar title="Floor Map" userName="Sarah Attendant" />

        <div className="flex-1 overflow-auto p-8">
          {/* Floor Map Info */}
          <Card className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Restaurant Floor
                </h2>
                <p className="text-slate-600 mt-1">
                  Click on a table to manage orders
                </p>
              </div>
              <div className="flex gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-green-100 border-2 border-green-300 rounded"></div>
                  <span className="text-sm text-slate-600">Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-red-100 border-2 border-red-300 rounded"></div>
                  <span className="text-sm text-slate-600">Occupied</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-yellow-100 border-2 border-yellow-300 rounded"></div>
                  <span className="text-sm text-slate-600">Reserved</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Table Grid */}
          <Card>
            <TableGrid tables={tables} onTableClick={handleTableClick} />
          </Card>
        </div>
      </div>
    </div>
  );
}
