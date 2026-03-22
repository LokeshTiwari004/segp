import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { menuItems } from "@/data/mockData";
import { Plus, Minus, ShoppingCart, ArrowLeft } from "lucide-react";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function AttendantOrder() {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedTable = location.state?.selectedTable;

  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (item: any) => {
    const existingItem = cart.find((ci) => ci.id === item.id);
    if (existingItem) {
      setCart(
        cart.map((ci) =>
          ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId: number) => {
    const item = cart.find((ci) => ci.id === itemId);
    if (item && item.quantity > 1) {
      setCart(
        cart.map((ci) =>
          ci.id === itemId ? { ...ci, quantity: ci.quantity - 1 } : ci
        )
      );
    } else {
      setCart(cart.filter((ci) => ci.id !== itemId));
    }
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      alert("Please add items to the cart");
      return;
    }
    navigate("/billing", { state: { cartItems: cart, subtotal, tax, total } });
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar role="attendant" />
      <div className="flex-1 flex flex-col">
        <Navbar title="Place Order" userName="Sarah Attendant" />

        <div className="flex-1 overflow-hidden p-8">
          <div className="flex items-center gap-4 mb-8">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate("/attendant")}
              className="flex items-center gap-2"
            >
              <ArrowLeft size={16} />
              Back to Floor
            </Button>
            {selectedTable && (
              <div className="text-lg font-semibold text-slate-700">
                Table {selectedTable.number}
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-8 h-full">
            {/* Menu Items */}
            <div className="col-span-2 overflow-auto">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Menu Items
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {menuItems.map((item) => (
                  <Card key={item.id} className="flex flex-col">
                    <div className="text-3xl mb-2">{item.image}</div>
                    <h4 className="font-semibold text-slate-900">
                      {item.name}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      {item.category}
                    </p>
                    <p className="text-lg font-bold text-blue-600 mt-2">
                      ${item.price.toFixed(2)}
                    </p>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => addToCart(item)}
                      className="mt-3 w-full"
                    >
                      <Plus size={16} />
                      Add
                    </Button>
                  </Card>
                ))}
              </div>
            </div>

            {/* Cart Sidebar */}
            <div className="flex flex-col">
              <Card className="flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <ShoppingCart size={20} />
                  Order Summary
                </h3>

                {cart.length === 0 ? (
                  <p className="text-slate-500 text-center py-8">
                    Cart is empty
                  </p>
                ) : (
                  <>
                    <div className="flex-1 overflow-auto space-y-3 mb-6">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between bg-slate-50 p-3 rounded-lg"
                        >
                          <div className="flex-1">
                            <p className="text-sm font-medium text-slate-900">
                              {item.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              ${item.price.toFixed(2)}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="p-1 hover:bg-slate-200 rounded"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="w-6 text-center font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => addToCart(item)}
                              className="p-1 hover:bg-slate-200 rounded"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Totals */}
                    <div className="space-y-2 border-t border-slate-200 pt-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Subtotal:</span>
                        <span className="font-medium">${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Tax (10%):</span>
                        <span className="font-medium">${tax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-lg font-bold border-t border-slate-200 pt-3 mt-3">
                        <span>Total:</span>
                        <span className="text-blue-600">${total.toFixed(2)}</span>
                      </div>

                      <Button
                        variant="primary"
                        size="lg"
                        onClick={handlePlaceOrder}
                        className="w-full mt-4"
                        disabled={cart.length === 0}
                      >
                        Place Order
                      </Button>
                    </div>
                  </>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
