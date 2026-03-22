import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/Card";
import { OrderCard } from "@/components/OrderCard";
import { kitchenOrders } from "@/data/mockData";

interface KitchenOrder {
  id: number;
  table: number;
  items: string[];
  status: "pending" | "preparing" | "ready";
  time: string;
}

export default function KitchenDashboard() {
  const [orders, setOrders] = useState<KitchenOrder[]>(kitchenOrders);

  const pendingOrders = orders.filter((o) => o.status === "pending");
  const preparingOrders = orders.filter((o) => o.status === "preparing");
  const readyOrders = orders.filter((o) => o.status === "ready");

  const handleStart = (orderId: number) => {
    setOrders(
      orders.map((o) =>
        o.id === orderId ? { ...o, status: "preparing" as const } : o
      )
    );
  };

  const handleComplete = (orderId: number) => {
    setOrders(
      orders.map((o) =>
        o.id === orderId ? { ...o, status: "ready" as const } : o
      )
    );
  };

  const Column = ({
    title,
    items,
    onStart,
    onComplete,
  }: {
    title: string;
    items: KitchenOrder[];
    onStart?: (id: number) => void;
    onComplete?: (id: number) => void;
  }) => (
    <div className="flex flex-col">
      <h3 className="text-lg font-bold text-slate-900 mb-4 pb-3 border-b-2 border-blue-500">
        {title}
      </h3>
      <div className="space-y-4 flex-1 overflow-auto">
        {items.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            <p className="text-sm">No orders</p>
          </div>
        ) : (
          items.map((order) => (
            <OrderCard
              key={order.id}
              orderId={order.id}
              tableNumber={order.table}
              items={order.items}
              status={order.status}
              time={order.time}
              onStart={onStart ? () => onStart(order.id) : undefined}
              onComplete={onComplete ? () => onComplete(order.id) : undefined}
            />
          ))
        )}
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar role="kitchen" />
      <div className="flex-1 flex flex-col">
        <Navbar title="Kitchen Dashboard" userName="Chef Mike" />

        <div className="flex-1 overflow-auto p-8">
          <div className="h-full">
            <div className="grid grid-cols-3 gap-8 h-full">
              <Card className="flex flex-col h-full overflow-hidden">
                <Column
                  title="⏳ Pending Orders"
                  items={pendingOrders}
                  onStart={handleStart}
                />
              </Card>

              <Card className="flex flex-col h-full overflow-hidden">
                <Column
                  title="👨‍🍳 Preparing"
                  items={preparingOrders}
                  onComplete={handleComplete}
                />
              </Card>

              <Card className="flex flex-col h-full overflow-hidden">
                <Column
                  title="✅ Ready for Pickup"
                  items={readyOrders}
                />
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
