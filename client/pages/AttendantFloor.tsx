import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { TableGrid } from "@/components/TableGrid";
import { tables } from "@/data/mockData";
import { Check, AlertCircle, Clock } from "lucide-react";

export default function AttendantFloor() {
  const navigate = useNavigate();

  const handleTableClick = (table: any) => {
    // Navigate to order page when table is clicked
    navigate("/attendant/order", { state: { selectedTable: table } });
  };

  const stats = {
    available: tables.filter(t => t.status === "available").length,
    occupied: tables.filter(t => t.status === "occupied").length,
    reserved: tables.filter(t => t.status === "reserved").length,
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar role="attendant" />
      <div className="flex-1 flex flex-col">
        <Navbar title="Floor Map" userName="Sarah Attendant" />

        <div className="flex-1 overflow-auto p-8">
          {/* Header with Stats */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">Restaurant Floor</h1>
                <p className="text-slate-600 mt-1">Manage table assignments and orders</p>
              </div>
            </div>

            {/* Status Legend Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 hover:shadow-md transition-all">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-success/10 rounded-lg">
                    <Check className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Available</p>
                    <p className="text-2xl font-bold text-success">{stats.available}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 hover:shadow-md transition-all">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-danger/10 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-danger" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Occupied</p>
                    <p className="text-2xl font-bold text-danger">{stats.occupied}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 hover:shadow-md transition-all">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-warning/10 rounded-lg">
                    <Clock className="w-5 h-5 text-warning" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Reserved</p>
                    <p className="text-2xl font-bold text-warning">{stats.reserved}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Table Grid */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Table Layout</h2>
            <TableGrid tables={tables} onTableClick={handleTableClick} />
          </div>
        </div>
      </div>
    </div>
  );
}
