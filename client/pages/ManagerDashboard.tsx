import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/Card";
import { orders, feedback } from "@/data/mockData";
import { TrendingUp, DollarSign, AlertTriangle, ShoppingCart } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const chartData = [
  { name: "Mon", orders: 24, revenue: 2400 },
  { name: "Tue", orders: 13, revenue: 2210 },
  { name: "Wed", orders: 20, revenue: 2290 },
  { name: "Thu", orders: 39, revenue: 2000 },
  { name: "Fri", orders: 48, revenue: 2181 },
  { name: "Sat", orders: 38, revenue: 2500 },
  { name: "Sun", orders: 43, revenue: 2100 },
];

export default function ManagerDashboard() {
  const activeOrders = orders.filter((o) => o.status !== "Ready").length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const feedbackStats = {
    positive: feedback.filter((f) => f.rating >= 4).length,
    neutral: feedback.filter((f) => f.rating === 3).length,
    negative: feedback.filter((f) => f.rating < 3).length,
  };

  const KPICard = ({ icon: Icon, title, value, trend, color = "primary" }: any) => {
    const colorClasses = {
      primary: "bg-blue-50 text-primary",
      success: "bg-green-50 text-success",
      warning: "bg-warning/10 text-warning",
      danger: "bg-red-50 text-danger",
    };

    return (
      <div className={`${colorClasses[color]} rounded-xl p-6 border border-slate-200 hover:border-slate-300 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 group cursor-pointer`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-600 mb-1">{title}</p>
            <p className="text-3xl font-bold text-slate-900 mb-2">{value}</p>
            {trend && (
              <p className={`text-xs font-semibold flex items-center gap-1 ${color === "success" || color === "primary" ? "text-success" : "text-warning"}`}>
                <TrendingUp size={14} className="group-hover:translate-y-0.5 transition-transform" /> {trend}
              </p>
            )}
          </div>
          <div className={`p-3 rounded-lg ${colorClasses[color]} group-hover:scale-110 transition-transform duration-200`}>
            <Icon size={28} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar role="manager" />
      <div className="flex-1 flex flex-col">
        <Navbar title="Manager Dashboard" userName="John Manager" />

        <div className="flex-1 overflow-auto p-8">
          {/* KPI Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-fade-in">
            <KPICard
              icon={ShoppingCart}
              title="Active Orders"
              value={activeOrders}
              trend="+12% this week"
              color="primary"
            />
            <KPICard
              icon={DollarSign}
              title="Total Revenue"
              value={`$${totalRevenue.toFixed(2)}`}
              trend="+8% this week"
              color="success"
            />
            <KPICard
              icon={AlertTriangle}
              title="Low Stock Items"
              value="3"
              trend="Needs attention"
              color="warning"
            />
            <KPICard
              icon={AlertTriangle}
              title="Active Alerts"
              value="5"
              trend="2 critical"
              color="danger"
            />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all duration-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Orders Trend
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }}
                    cursor={{ stroke: "#94a3b8", strokeDasharray: "5 5" }}
                  />
                  <Line type="monotone" dataKey="orders" stroke="#2563eb" strokeWidth={2} dot={{ fill: "#2563eb" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all duration-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Revenue Trend
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }}
                    cursor={{ fill: "#f1f5f9" }}
                  />
                  <Bar dataKey="revenue" fill="#22c55e" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Orders Table */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              Recent Orders
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="text-left py-3 px-4 font-bold text-slate-700">
                      Order ID
                    </th>
                    <th className="text-left py-3 px-4 font-bold text-slate-700">
                      Table
                    </th>
                    <th className="text-left py-3 px-4 font-bold text-slate-700">
                      Type
                    </th>
                    <th className="text-left py-3 px-4 font-bold text-slate-700">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 font-bold text-slate-700">
                      Time
                    </th>
                    <th className="text-left py-3 px-4 font-bold text-slate-700">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4 font-semibold text-slate-900">
                        #{order.id}
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {order.table || "N/A"}
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {order.type}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 ${
                            order.status === "Pending"
                              ? "bg-warning/20 text-warning"
                              : order.status === "Preparing"
                              ? "bg-primary/20 text-primary"
                              : "bg-success/20 text-success"
                          }`}
                        >
                          <span className="w-2 h-2 rounded-full bg-current" />
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {order.time}
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-900">
                        ${order.total.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Feedback Section */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-6">
              Customer Feedback Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-gradient-to-br from-success/10 to-success/5 rounded-xl border border-success/20 hover:shadow-md transition-all duration-200">
                <div className="text-4xl font-bold text-success mb-2">
                  {feedbackStats.positive}
                </div>
                <p className="text-sm font-semibold text-slate-700">Positive</p>
                <p className="text-xs text-slate-500 mt-1">{Math.round((feedbackStats.positive / feedback.length) * 100)}% of feedback</p>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-warning/10 to-warning/5 rounded-xl border border-warning/20 hover:shadow-md transition-all duration-200">
                <div className="text-4xl font-bold text-warning mb-2">
                  {feedbackStats.neutral}
                </div>
                <p className="text-sm font-semibold text-slate-700">Neutral</p>
                <p className="text-xs text-slate-500 mt-1">{Math.round((feedbackStats.neutral / feedback.length) * 100)}% of feedback</p>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-danger/10 to-danger/5 rounded-xl border border-danger/20 hover:shadow-md transition-all duration-200">
                <div className="text-4xl font-bold text-danger mb-2">
                  {feedbackStats.negative}
                </div>
                <p className="text-sm font-semibold text-slate-700">Negative</p>
                <p className="text-xs text-slate-500 mt-1">{Math.round((feedbackStats.negative / feedback.length) * 100)}% of feedback</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
