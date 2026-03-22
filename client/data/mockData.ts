export const tables = [
  { id: 1, status: "available", number: 1, capacity: 2 },
  { id: 2, status: "occupied", number: 2, capacity: 2 },
  { id: 3, status: "reserved", number: 3, capacity: 4 },
  { id: 4, status: "available", number: 4, capacity: 4 },
  { id: 5, status: "occupied", number: 5, capacity: 4 },
  { id: 6, status: "available", number: 6, capacity: 4 },
  { id: 7, status: "available", number: 7, capacity: 6 },
  { id: 8, status: "occupied", number: 8, capacity: 6 },
  { id: 9, status: "reserved", number: 9, capacity: 6 },
];

export const menuItems = [
  { id: 1, name: "Caesar Salad", price: 8.99, category: "Salads", image: "🥗" },
  { id: 2, name: "Margherita Pizza", price: 12.99, category: "Pizza", image: "🍕" },
  { id: 3, name: "Grilled Salmon", price: 18.99, category: "Mains", image: "🐟" },
  { id: 4, name: "Pasta Carbonara", price: 14.99, category: "Pasta", image: "🍝" },
  { id: 5, name: "Burger Deluxe", price: 13.99, category: "Burgers", image: "🍔" },
  { id: 6, name: "Chocolate Cake", price: 6.99, category: "Desserts", image: "🍰" },
  { id: 7, name: "Iced Tea", price: 3.99, category: "Beverages", image: "🧋" },
  { id: 8, name: "Espresso", price: 4.99, category: "Beverages", image: "☕" },
  { id: 9, name: "Chicken Wings", price: 10.99, category: "Appetizers", image: "🍗" },
  { id: 10, name: "Garlic Bread", price: 5.99, category: "Appetizers", image: "🥖" },
];

export const orders = [
  { id: 1001, table: 2, type: "Dine-in", status: "Preparing", time: "10:30", total: 35.97 },
  { id: 1002, table: 5, type: "Dine-in", status: "Pending", time: "10:45", total: 45.97 },
  { id: 1003, table: 8, type: "Dine-in", status: "Ready", time: "11:00", total: 28.98 },
  { id: 1004, table: null, type: "Takeaway", status: "Preparing", time: "11:15", total: 32.97 },
  { id: 1005, table: null, type: "Delivery", status: "Pending", time: "11:30", total: 52.97 },
];

export const inventoryItems = [
  { id: 1, name: "Tomato", stock: 5, threshold: 20, unit: "kg" },
  { id: 2, name: "Cheese", stock: 8, threshold: 15, unit: "kg" },
  { id: 3, name: "Chicken", stock: 12, threshold: 30, unit: "kg" },
  { id: 4, name: "Olive Oil", stock: 3, threshold: 10, unit: "liters" },
  { id: 5, name: "Flour", stock: 25, threshold: 20, unit: "kg" },
  { id: 6, name: "Sugar", stock: 18, threshold: 25, unit: "kg" },
  { id: 7, name: "Salt", stock: 2, threshold: 5, unit: "kg" },
];

export const feedback = [
  { id: 1, rating: 5, comment: "Amazing food and service!" },
  { id: 2, rating: 4, comment: "Good experience overall" },
  { id: 3, rating: 3, comment: "Average, could be better" },
  { id: 4, rating: 5, comment: "Best restaurant in town" },
  { id: 5, rating: 2, comment: "Food was cold" },
];

export const vendors = [
  { id: 1, name: "Fresh Farms Co.", contact: "555-0101", email: "sales@freshfarms.com" },
  { id: 2, name: "Quality Meats Inc.", contact: "555-0102", email: "info@qualitymeats.com" },
  { id: 3, name: "Organic Produce Ltd.", contact: "555-0103", email: "orders@organicproduce.com" },
];

export const kitchenOrders = [
  {
    id: 1001,
    table: 2,
    items: ["Margherita Pizza", "Caesar Salad"],
    status: "pending",
    time: "2 mins",
  },
  {
    id: 1002,
    table: 5,
    items: ["Grilled Salmon", "Pasta Carbonara", "Garlic Bread"],
    status: "preparing",
    time: "5 mins",
  },
  {
    id: 1003,
    table: 8,
    items: ["Burger Deluxe", "Chicken Wings"],
    status: "ready",
    time: "0 mins",
  },
];
