import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { menuItems } from "@/data/mockData";
import { Plus, Minus, ShoppingCart, ArrowLeft, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function AttendantOrder() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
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
    toast({ title: "Added to cart", description: item.name });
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

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      toast({ title: "Cart is empty", description: "Please add items to the cart", variant: "destructive" });
      return;
    }
    setTimeout(() => {
      navigate("/billing", { state: { cartItems: cart, subtotal, tax, total } });
    }, 300);
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar role="attendant" />
      <div className="flex-1 flex flex-col">
        <Navbar title="Place Order" userName="Sarah Attendant" />

        <div className="flex-1 overflow-hidden p-8">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <button
                onClick={() => navigate("/attendant")}
                className="flex items-center gap-2 text-primary hover:text-blue-700 font-semibold transition-colors mb-2"
              >
                <ArrowLeft size={18} />
                Back to Floor
              </button>
              {selectedTable && (
                <div className="text-3xl font-bold text-slate-900">
                  Table {selectedTable.number}
                </div>
              )}
            </div>
            <div className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-lg">
              <p className="text-sm text-slate-600">Items in cart: <span className="font-bold text-primary">{cart.length}</span></p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
            {/* Menu Items */}
            <div className="lg:col-span-2 overflow-auto">
              <h3 className="text-xl font-bold text-slate-900 mb-6">
                Select Items
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => addToCart(item)}
                    className="bg-white rounded-xl border border-slate-200 hover:border-primary/50 hover:shadow-md transition-all duration-200 p-4 group cursor-pointer active:scale-95"
                  >
                    <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{item.image}</div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1 line-clamp-2">
                      {item.name}
                    </h4>
                    <p className="text-xs text-slate-500 mb-3">
                      {item.category}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-bold text-primary">
                        ${item.price.toFixed(2)}
                      </p>
                      <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                        <Plus size={16} />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Cart Sidebar */}
            <div className="flex flex-col bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="p-6 border-b border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-2">
                  <ShoppingCart size={20} className="text-primary" />
                  Order Summary
                </h3>
                <p className="text-xs text-slate-600">Table {selectedTable?.number}</p>
              </div>

              {cart.length === 0 ? (
                <div className="flex-1 flex items-center justify-center p-6">
                  <p className="text-slate-500 text-center">
                    <p className="text-3xl mb-2">📋</p>
                    Cart is empty
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex-1 overflow-auto space-y-2 p-4">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between bg-slate-50 p-3 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-slate-600">
                            ${item.price.toFixed(2)} each
                          </p>
                        </div>
                        <div className="flex items-center gap-2 ml-2">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-1 hover:bg-slate-200 rounded transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-6 text-center font-bold text-slate-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => addToCart(item)}
                            className="p-1 hover:bg-slate-200 rounded transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-1 hover:bg-danger/10 hover:text-danger rounded transition-colors ml-1"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="p-6 border-t border-slate-200 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Subtotal:</span>
                      <span className="font-semibold">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Tax (10%):</span>
                      <span className="font-semibold">${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold border-t border-slate-200 pt-3">
                      <span>Total:</span>
                      <span className="text-primary">${total.toFixed(2)}</span>
                    </div>

                    <button
                      onClick={handlePlaceOrder}
                      disabled={cart.length === 0}
                      className="w-full mt-4 bg-primary hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Place Order
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
