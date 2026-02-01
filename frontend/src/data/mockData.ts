import { Product, RentalOrder, Invoice, User } from "@/types/rental";

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Sony A7 IV Camera",
    description: "Professional full-frame mirrorless camera with 33MP sensor and 4K video recording. Perfect for photography and videography projects.",
    category: "Cameras",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop",
    pricePerHour: 50,
    pricePerDay: 350,
    pricePerWeek: 1500,
    quantityAvailable: 5,
    attributes: [
      { name: "Brand", value: "Sony" },
      { name: "Resolution", value: "33MP" }
    ],
    isPublished: true
  },
  {
    id: "2",
    name: "MacBook Pro 16\"",
    description: "Powerful laptop with M3 Pro chip, 18GB RAM, perfect for video editing, software development, and creative work.",
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop",
    pricePerHour: 30,
    pricePerDay: 200,
    pricePerWeek: 900,
    quantityAvailable: 8,
    attributes: [
      { name: "Brand", value: "Apple" },
      { name: "RAM", value: "18GB" }
    ],
    isPublished: true
  },
  {
    id: "3",
    name: "Epson EB-2250U Projector",
    description: "High-brightness projector with 5000 lumens, WUXGA resolution. Ideal for conferences and presentations.",
    category: "Projectors",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=300&fit=crop",
    pricePerHour: 40,
    pricePerDay: 250,
    pricePerWeek: 1100,
    quantityAvailable: 3,
    attributes: [
      { name: "Brand", value: "Epson" },
      { name: "Lumens", value: "5000" }
    ],
    isPublished: true
  },
  {
    id: "4",
    name: "DJI Ronin RS3 Pro",
    description: "Professional 3-axis gimbal stabilizer for cinema cameras. Smooth footage guaranteed.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=400&h=300&fit=crop",
    pricePerHour: 25,
    pricePerDay: 150,
    pricePerWeek: 600,
    quantityAvailable: 6,
    attributes: [
      { name: "Brand", value: "DJI" },
      { name: "Payload", value: "4.5kg" }
    ],
    isPublished: true
  },
  {
    id: "5",
    name: "Shure SM7B Microphone",
    description: "Industry-standard dynamic microphone for podcasting, streaming, and vocal recording.",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=300&fit=crop",
    pricePerHour: 15,
    pricePerDay: 80,
    pricePerWeek: 350,
    quantityAvailable: 10,
    attributes: [
      { name: "Brand", value: "Shure" },
      { name: "Type", value: "Dynamic" }
    ],
    isPublished: true
  },
  {
    id: "6",
    name: "Dell UltraSharp 32\" Monitor",
    description: "4K UHD monitor with accurate color reproduction. Perfect for design and video editing.",
    category: "Monitors",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop",
    pricePerHour: 20,
    pricePerDay: 120,
    pricePerWeek: 500,
    quantityAvailable: 4,
    attributes: [
      { name: "Brand", value: "Dell" },
      { name: "Resolution", value: "4K UHD" }
    ],
    isPublished: true
  }
];

export const mockOrders: RentalOrder[] = [
  {
    id: "ORD-001",
    quotationId: "QT-001",
    items: [],
    status: "in_progress",
    totalAmount: 1050,
    paidAmount: 500,
    securityDeposit: 200,
    pickupDate: new Date("2026-01-28"),
    returnDate: new Date("2026-02-04"),
    createdAt: new Date("2026-01-27"),
    customerId: "CUST-001",
    vendorId: "VEND-001"
  },
  {
    id: "ORD-002",
    quotationId: "QT-002",
    items: [],
    status: "confirmed",
    totalAmount: 450,
    paidAmount: 450,
    securityDeposit: 100,
    pickupDate: new Date("2026-02-01"),
    returnDate: new Date("2026-02-03"),
    createdAt: new Date("2026-01-30"),
    customerId: "CUST-002",
    vendorId: "VEND-001"
  },
  {
    id: "ORD-003",
    quotationId: "QT-003",
    items: [],
    status: "completed",
    totalAmount: 2100,
    paidAmount: 2100,
    securityDeposit: 300,
    pickupDate: new Date("2026-01-15"),
    returnDate: new Date("2026-01-22"),
    createdAt: new Date("2026-01-14"),
    customerId: "CUST-001",
    vendorId: "VEND-001"
  }
];

export const mockInvoices: Invoice[] = [
  {
    id: "INV-001",
    orderId: "ORD-001",
    amount: 1050,
    tax: 189,
    totalAmount: 1239,
    status: "partial",
    createdAt: new Date("2026-01-27"),
    dueDate: new Date("2026-02-06")
  },
  {
    id: "INV-002",
    orderId: "ORD-002",
    amount: 450,
    tax: 81,
    totalAmount: 531,
    status: "paid",
    createdAt: new Date("2026-01-30"),
    dueDate: new Date("2026-02-10")
  }
];

export const mockUser: User = {
  id: "CUST-001",
  name: "John Doe",
  email: "john@company.com",
  companyName: "Tech Solutions Inc.",
  gstin: "27AABCT1234F1ZA",
  role: "customer"
};

export const categories = [
  "All",
  "Cameras",
  "Laptops",
  "Projectors",
  "Audio",
  "Monitors",
  "Accessories"
];
