export interface MongoCollection {
  name: string;
  count: number;
  size: string;
}

export interface MongoDatabase {
  name: string;
  collections: MongoCollection[];
}

export const mockDatabases: MongoDatabase[] = [
  {
    name: "ecommerce_prod",
    collections: [
      { name: "users", count: 24589, size: "12.4 MB" },
      { name: "orders", count: 89234, size: "45.2 MB" },
      { name: "products", count: 3421, size: "8.1 MB" },
      { name: "reviews", count: 15678, size: "6.3 MB" },
      { name: "sessions", count: 102345, size: "18.7 MB" },
    ],
  },
  {
    name: "analytics_db",
    collections: [
      { name: "events", count: 1245678, size: "234.5 MB" },
      { name: "pageviews", count: 567890, size: "89.1 MB" },
      { name: "conversions", count: 12345, size: "4.2 MB" },
    ],
  },
];

export interface MongoDocument {
  _id: string;
  [key: string]: unknown;
}

export const mockDocuments: MongoDocument[] = [
  {
    _id: "64f1a2b3c4d5e6f7a8b9c0d1",
    name: "Alice Johnson",
    email: "alice@example.com",
    age: 29,
    plan: "pro",
    createdAt: "2024-01-15T10:30:00Z",
    orders: 47,
    totalSpent: 2340.50,
    active: true,
  },
  {
    _id: "64f1a2b3c4d5e6f7a8b9c0d2",
    name: "Bob Smith",
    email: "bob@example.com",
    age: 34,
    plan: "free",
    createdAt: "2024-02-20T14:15:00Z",
    orders: 12,
    totalSpent: 450.00,
    active: true,
  },
  {
    _id: "64f1a2b3c4d5e6f7a8b9c0d3",
    name: "Carol Williams",
    email: "carol@example.com",
    age: 41,
    plan: "team",
    createdAt: "2023-11-05T08:45:00Z",
    orders: 89,
    totalSpent: 5670.25,
    active: true,
  },
  {
    _id: "64f1a2b3c4d5e6f7a8b9c0d4",
    name: "David Brown",
    email: "david@example.com",
    age: 26,
    plan: "pro",
    createdAt: "2024-03-10T16:20:00Z",
    orders: 23,
    totalSpent: 1120.75,
    active: false,
  },
  {
    _id: "64f1a2b3c4d5e6f7a8b9c0d5",
    name: "Eve Davis",
    email: "eve@example.com",
    age: 38,
    plan: "free",
    createdAt: "2024-01-28T12:00:00Z",
    orders: 5,
    totalSpent: 89.99,
    active: true,
  },
  {
    _id: "64f1a2b3c4d5e6f7a8b9c0d6",
    name: "Frank Miller",
    email: "frank@example.com",
    age: 52,
    plan: "team",
    createdAt: "2023-09-14T09:30:00Z",
    orders: 156,
    totalSpent: 12450.00,
    active: true,
  },
];

export interface QueryHistoryItem {
  id: string;
  query: string;
  collection: string;
  timestamp: string;
  resultCount: number;
  duration: string;
}

export const mockQueryHistory: QueryHistoryItem[] = [
  {
    id: "qh1",
    query: 'db.users.find({ plan: "pro" })',
    collection: "users",
    timestamp: "2 min ago",
    resultCount: 8432,
    duration: "23ms",
  },
  {
    id: "qh2",
    query: 'db.orders.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }])',
    collection: "orders",
    timestamp: "15 min ago",
    resultCount: 4,
    duration: "156ms",
  },
  {
    id: "qh3",
    query: 'db.products.find({ price: { $gt: 100 } }).sort({ price: -1 })',
    collection: "products",
    timestamp: "1 hour ago",
    resultCount: 342,
    duration: "45ms",
  },
];

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  query?: string;
  explanation?: string;
  suggestions?: string[];
  chartData?: { name: string; value: number }[];
  chartType?: "bar" | "pie";
}

export const mockChatMessages: ChatMessage[] = [
  {
    id: "msg1",
    role: "user",
    content: "Show me users by subscription plan",
  },
  {
    id: "msg2",
    role: "assistant",
    content: "Here's the distribution of users across subscription plans:",
    query: 'db.users.aggregate([\n  { $group: { _id: "$plan", count: { $sum: 1 } } },\n  { $sort: { count: -1 } }\n])',
    explanation: "This aggregation groups users by their plan field and counts how many users are on each plan.",
    suggestions: ["Show revenue by plan", "Find inactive pro users", "Compare monthly signups"],
    chartData: [
      { name: "Free", value: 12450 },
      { name: "Pro", value: 8432 },
      { name: "Team", value: 3707 },
    ],
    chartType: "bar",
  },
];
