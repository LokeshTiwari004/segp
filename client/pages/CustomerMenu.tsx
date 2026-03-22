import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { menuItems } from "@/data/mockData";
import { Search, ShoppingCart, MessageCircle, Star } from "lucide-react";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function CustomerMenu() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(menuItems.map((item) => item.category))];

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="p-4">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Menu</h1>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-3 text-slate-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search menu..."
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="p-4 space-y-4 pb-32">
        {filteredItems.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            <p>No items found</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <Card key={item.id} className="flex gap-4">
              <div className="text-5xl">{item.image}</div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900">{item.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{item.category}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-lg font-bold text-blue-600">
                    ${item.price.toFixed(2)}
                  </span>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Sticky Cart Button */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4">
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => navigate("/customer/ai")}
          >
            <ShoppingCart size={20} />
            View Cart ({cart.length}) - ${cartTotal.toFixed(2)}
          </Button>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex gap-2 p-4 mt-20">
        <Button
          variant={selectedCategory === "All" ? "primary" : "secondary"}
          size="sm"
          className="flex-1"
          onClick={() => navigate("/customer")}
        >
          Menu
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="flex-1"
          onClick={() => navigate("/customer/ai")}
        >
          <MessageCircle size={16} />
          AI Help
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="flex-1"
          onClick={() => navigate("/customer/feedback")}
        >
          <Star size={16} />
          Feedback
        </Button>
      </div>
    </div>
  );
}
