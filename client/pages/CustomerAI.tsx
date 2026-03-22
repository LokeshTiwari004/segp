import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Send, ArrowLeft, MessageCircle, Menu, Star } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: Date;
}

const AI_RESPONSES = [
  "That's a great question! We have a delicious Grilled Salmon that pairs well with our Caesar Salad.",
  "Our Margherita Pizza is one of our most popular dishes. Fresh ingredients and authentic taste!",
  "Would you like some recommendations? I'd suggest our Burger Deluxe with Garlic Bread - a perfect combo!",
  "We have excellent vegetarian options. Try our Caesar Salad or Margherita Pizza!",
  "For dessert, I recommend our Chocolate Cake. It's decadent and pairs well with an Espresso!",
];

export default function CustomerAI() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "ai",
      text: "Hi! 👋 I'm your AI assistant. How can I help you today? Would you like menu recommendations?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: String(Date.now()),
      sender: "user",
      text: inputValue,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputValue("");

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: String(Date.now() + 1),
        sender: "ai",
        text: AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)],
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 p-4 flex items-center gap-3">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate("/customer")}
        >
          <ArrowLeft size={16} />
        </Button>
        <div>
          <h1 className="text-lg font-bold text-slate-900">AI Assistant</h1>
          <p className="text-xs text-slate-500">Always here to help</p>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-xs px-4 py-3 rounded-lg ${
                message.sender === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-white border border-slate-200 text-slate-900 rounded-bl-none"
              }`}
            >
              <p className="text-sm">{message.text}</p>
              <p
                className={`text-xs mt-1 ${
                  message.sender === "user" ? "text-blue-100" : "text-slate-500"
                }`}
              >
                {message.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-slate-200 p-4">
        <div className="flex gap-3 mb-4">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Ask me about our menu..."
            className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <Button
            variant="primary"
            size="md"
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
          >
            <Send size={18} />
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="space-y-2">
          <p className="text-xs text-slate-500 font-semibold">Quick Suggestions:</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              "Recommend dishes",
              "Vegetarian options",
              "Dessert suggestions",
              "Special combos",
            ].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setInputValue(suggestion)}
                className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-lg transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-slate-200 flex gap-2 p-4">
        <Button
          variant="secondary"
          size="sm"
          className="flex-1"
          onClick={() => navigate("/customer")}
        >
          <Menu size={16} />
          Menu
        </Button>
        <Button
          variant="primary"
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
