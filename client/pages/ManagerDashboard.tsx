import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/Card";
import { orders, feedback } from "@/data/mockData";
import { TrendingUp, DollarSign, AlertCircle, ShoppingCart } from "lucide-react";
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

  const KPICard = ({ icon: Icon, title, value, trend }: any) => (
    <Card className="flex items-start gap-4">
      <div className="p-3 bg-blue-100 rounded-lg">
        <Icon size={24} className="text-blue-600" />
      </div>
      <div className="flex-1">
        <p className="text-sm text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
        {trend && (
          <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
            <TrendingUp size={14} /> {trend}
          </p>
        )}
      </div>
    </Card>
  );

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar role="manager" />
      <div className="flex-1 flex flex-col">
        <Navbar title="Manager Dashboard" userName="John Manager" />

        <div className="flex-1 overflow-auto p-8">
          {/* KPI Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <KPICard
              icon={ShoppingCart}
              title="Active Orders"
              value={activeOrders}
              trend="+12% this week"
            />
            <KPICard
              icon={DollarSign}
              title="Total Revenue"
              value={`$${totalRevenue.toFixed(2)}`}
              trend="+8% this week"
            />
            <KPICard
              icon={AlertCircle}
              title="Low Stock Items"
              value="3"
              trend="Needs attention"
            />
            <KPICard
              icon={AlertCircle}
              title="Active Alerts"
              value="5"
              trend="2 critical"
            />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Orders Trend
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="orders" stroke="#3b82f6" />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            <Card>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Revenue Trend
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Orders Table */}
          <Card className="mb-8">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              Recent Orders
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Order ID
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Table
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Type
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Time
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 px-4 font-medium text-slate-900">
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
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            order.status === "Pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : order.status === "Preparing"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-green-100 text-green-800"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {order.time}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-900">
                        ${order.total.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Feedback Section */}
          <Card>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              Customer Feedback
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600">
                  {feedbackStats.positive}
                </div>
                <p className="text-sm text-green-700 mt-2">Positive</p>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-3xl font-bold text-yellow-600">
                  {feedbackStats.neutral}
                </div>
                <p className="text-sm text-yellow-700 mt-2">Neutral</p>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-3xl font-bold text-red-600">
                  {feedbackStats.negative}
                </div>
                <p className="text-sm text-red-700 mt-2">Negative</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
