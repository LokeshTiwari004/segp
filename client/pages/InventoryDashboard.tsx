import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { inventoryItems, vendors } from "@/data/mockData";
import { Plus, Phone, AlertTriangle } from "lucide-react";

export default function InventoryDashboard() {
  const [items, setItems] = useState(inventoryItems);
  const [showAddStock, setShowAddStock] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [stockAmount, setStockAmount] = useState("");

  const lowStockItems = items.filter((item) => item.stock < item.threshold);

  const handleAddStock = () => {
    if (!selectedItem || !stockAmount) return;
    
    setItems(
      items.map((item) =>
        item.id === selectedItem.id
          ? { ...item, stock: item.stock + parseInt(stockAmount) }
          : item
      )
    );
    setShowAddStock(false);
    setStockAmount("");
    setSelectedItem(null);
  };

  const handleContactVendor = (item: any) => {
    alert(
      `Contacting vendor for ${item.name}...\nVendor will be notified to restock`
    );
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar role="inventory" />
      <div className="flex-1 flex flex-col">
        <Navbar title="Inventory Management" userName="Raj Inventory" />

        <div className="flex-1 overflow-auto p-8">
          {/* Low Stock Alert */}
          {lowStockItems.length > 0 && (
            <Card className="mb-8 border-l-4 border-l-red-500 bg-red-50">
              <div className="flex items-start gap-4">
                <AlertTriangle className="text-red-600 mt-1" />
                <div>
                  <h3 className="font-bold text-red-900">Low Stock Alert</h3>
                  <p className="text-sm text-red-700 mt-1">
                    {lowStockItems.length} item{lowStockItems.length > 1 ? "s" : ""} below threshold
                  </p>
                </div>
              </div>
            </Card>
          )}

          <div className="grid grid-cols-3 gap-6 mb-8">
            <Card>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">
                  {items.length}
                </div>
                <p className="text-sm text-slate-600 mt-2">Total Items</p>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600">
                  {lowStockItems.length}
                </div>
                <p className="text-sm text-slate-600 mt-2">Low Stock</p>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">
                  {items.length - lowStockItems.length}
                </div>
                <p className="text-sm text-slate-600 mt-2">In Stock</p>
              </div>
            </Card>
          </div>

          {/* Inventory Table */}
          <Card className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900">
                Inventory Items
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Item Name
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Current Stock
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Threshold
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Unit
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => {
                    const isLowStock = item.stock < item.threshold;
                    return (
                      <tr
                        key={item.id}
                        className={`border-b border-slate-100 hover:bg-slate-50 ${
                          isLowStock ? "bg-red-50" : ""
                        }`}
                      >
                        <td className="py-3 px-4 font-medium text-slate-900">
                          {item.name}
                        </td>
                        <td className="py-3 px-4 text-slate-600">
                          {item.stock}
                        </td>
                        <td className="py-3 px-4 text-slate-600">
                          {item.threshold}
                        </td>
                        <td className="py-3 px-4 text-slate-600">
                          {item.unit}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              isLowStock
                                ? "bg-red-100 text-red-800"
                                : "bg-green-100 text-green-800"
                            }`}
                          >
                            {isLowStock ? "Low Stock" : "In Stock"}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => {
                                setSelectedItem(item);
                                setShowAddStock(true);
                              }}
                            >
                              <Plus size={14} />
                            </Button>
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => handleContactVendor(item)}
                              title="Contact vendor to restock"
                            >
                              <Phone size={14} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Add Stock Modal */}
          {showAddStock && selectedItem && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <Card className="max-w-md w-full">
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  Add Stock for {selectedItem.name}
                </h3>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Quantity to Add ({selectedItem.unit}):
                  </label>
                  <input
                    type="number"
                    value={stockAmount}
                    onChange={(e) => setStockAmount(e.target.value)}
                    placeholder="Enter quantity"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => {
                      setShowAddStock(false);
                      setStockAmount("");
                      setSelectedItem(null);
                    }}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={handleAddStock}
                    className="flex-1"
                  >
                    Add Stock
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {/* Vendors List */}
          <Card>
            <h3 className="text-lg font-bold text-slate-900 mb-6">
              Vendor Contacts
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {vendors.map((vendor) => (
                <div
                  key={vendor.id}
                  className="p-4 border border-slate-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
                >
                  <h4 className="font-semibold text-slate-900">{vendor.name}</h4>
                  <p className="text-sm text-slate-600 mt-2">📞 {vendor.contact}</p>
                  <p className="text-sm text-slate-600">📧 {vendor.email}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
