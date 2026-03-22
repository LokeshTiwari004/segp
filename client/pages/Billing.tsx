import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { CreditCard, QrCode, ArrowLeft } from "lucide-react";

export default function Billing() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems = [], subtotal = 0, tax = 0, total = 0 } = location.state || {};
  const [showQR, setShowQR] = useState(false);
  const [discount, setDiscount] = useState(0);

  const finalTotal = total - (total * discount) / 100;

  const handlePayNow = () => {
    alert("Payment processed successfully!");
    navigate("/attendant");
  };

  const handleGenerateQR = () => {
    setShowQR(!showQR);
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar role="attendant" />
      <div className="flex-1 flex flex-col">
        <Navbar title="Billing" userName="Sarah Attendant" />

        <div className="flex-1 overflow-auto p-8">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate("/attendant/order")}
            className="mb-6"
          >
            <ArrowLeft size={16} />
            Back to Order
          </Button>

          <div className="grid grid-cols-3 gap-8 max-w-6xl">
            {/* Order Summary */}
            <div className="col-span-2">
              <Card>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">
                  Order Details
                </h2>

                {cartItems.length === 0 ? (
                  <p className="text-slate-500 text-center py-8">
                    No items in order
                  </p>
                ) : (
                  <>
                    <div className="space-y-3 mb-6">
                      {cartItems.map((item: any) => (
                        <div
                          key={item.id}
                          className="flex justify-between items-center p-3 bg-slate-50 rounded-lg"
                        >
                          <div>
                            <p className="font-medium text-slate-900">
                              {item.name} x {item.quantity}
                            </p>
                            <p className="text-xs text-slate-500">
                              ${item.price.toFixed(2)} each
                            </p>
                          </div>
                          <p className="font-semibold text-slate-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Discount Section */}
                    <div className="border-t border-slate-200 pt-4">
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Discount (%):
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={discount}
                        onChange={(e) =>
                          setDiscount(Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))
                        }
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </>
                )}
              </Card>
            </div>

            {/* Billing Summary */}
            <div>
              <Card className="sticky top-8">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Bill Summary
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Subtotal:</span>
                    <span className="font-medium">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Tax (10%):</span>
                    <span className="font-medium">${tax.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Discount ({discount}%):</span>
                      <span className="font-medium">
                        -${((total * discount) / 100).toFixed(2)}
                      </span>
                    </div>
                  )}

                  <div className="border-t border-slate-200 pt-3">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-blue-600">
                        ${finalTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* QR Code Section */}
                {showQR && (
                  <div className="mb-6 p-4 bg-slate-50 rounded-lg text-center">
                    <div className="text-6xl mb-2">📱</div>
                    <p className="text-sm text-slate-600">
                      Scan with customer's phone
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Order ID: #1234
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button
                    variant="success"
                    size="lg"
                    onClick={handlePayNow}
                    className="w-full"
                  >
                    <CreditCard size={18} />
                    Pay Now
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={handleGenerateQR}
                    className="w-full"
                  >
                    <QrCode size={18} />
                    {showQR ? "Hide QR" : "Generate QR"}
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
