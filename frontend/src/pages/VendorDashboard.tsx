import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useAuth } from "@/context/AuthContext";
import {
  Package,
  Plus,
  Edit,
  Trash2,
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Eye,
  Calendar,
  BarChart3,
  PieChart,
  Download,
  Upload,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";
import { format } from "date-fns";
import { LineChart, Line, BarChart, Bar, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from "recharts";
import { toast } from "sonner";

// Mock data for vendor
const mockVendorProducts = [
  { id: "1", name: "Sony A7 IV Camera", category: "Cameras", pricePerDay: 350, quantityAvailable: 5, isPublished: true, totalRentals: 45, revenue: 15750 },
  { id: "2", name: "MacBook Pro 16\"", category: "Laptops", pricePerDay: 200, quantityAvailable: 8, isPublished: true, totalRentals: 62, revenue: 12400 },
  { id: "3", name: "Epson Projector", category: "Projectors", pricePerDay: 250, quantityAvailable: 3, isPublished: true, totalRentals: 28, revenue: 7000 },
  { id: "4", name: "DJI Ronin Gimbal", category: "Accessories", pricePerDay: 150, quantityAvailable: 6, isPublished: false, totalRentals: 19, revenue: 2850 },
];

const mockVendorOrders = [
  { id: "ORD-001", customer: "John Doe", product: "Sony A7 IV Camera", status: "in_progress", amount: 1050, pickupDate: new Date("2026-01-28"), returnDate: new Date("2026-02-04") },
  { id: "ORD-002", customer: "Jane Smith", product: "MacBook Pro 16\"", status: "confirmed", amount: 450, pickupDate: new Date("2026-02-01"), returnDate: new Date("2026-02-03") },
  { id: "ORD-003", customer: "Bob Johnson", product: "Epson Projector", status: "completed", amount: 2100, pickupDate: new Date("2026-01-15"), returnDate: new Date("2026-01-22") },
  { id: "ORD-004", customer: "Alice Williams", product: "DJI Ronin Gimbal", status: "picked_up", amount: 600, pickupDate: new Date("2026-01-29"), returnDate: new Date("2026-02-02") },
];

// Monthly revenue data
const monthlyRevenueData = [
  { month: 'Aug', revenue: 8500, orders: 12 },
  { month: 'Sep', revenue: 12300, orders: 18 },
  { month: 'Oct', revenue: 15600, orders: 22 },
  { month: 'Nov', revenue: 18900, orders: 28 },
  { month: 'Dec', revenue: 22400, orders: 34 },
  { month: 'Jan', revenue: 28150, orders: 42 },
];

// Product performance data
const productPerformanceData = [
  { name: 'Sony A7 IV', rentals: 45, fill: '#3b82f6' },
  { name: 'MacBook Pro', rentals: 62, fill: '#8b5cf6' },
  { name: 'Projector', rentals: 28, fill: '#10b981' },
  { name: 'DJI Gimbal', rentals: 19, fill: '#f59e0b' },
];

// Category distribution
const categoryDistribution = [
  { name: 'Cameras', value: 35, fill: '#3b82f6' },
  { name: 'Laptops', value: 40, fill: '#8b5cf6' },
  { name: 'Projectors', value: 15, fill: '#10b981' },
  { name: 'Accessories', value: 10, fill: '#f59e0b' },
];

const VendorDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Record<string, unknown> | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "",
    description: "",
    pricePerHour: "",
    pricePerDay: "",
    pricePerWeek: "",
    quantity: "",
  });

  const totalRevenue = monthlyRevenueData[monthlyRevenueData.length - 1].revenue;
  const totalOrders = mockVendorOrders.length;
  const activeRentals = mockVendorOrders.filter(o => o.status === 'in_progress' || o.status === 'picked_up').length;
  const totalProducts = mockVendorProducts.length;

  const handleAddProduct = () => {
    toast.success("Product added successfully!");
    setIsAddProductOpen(false);
    setNewProduct({ name: "", category: "", description: "", pricePerHour: "", pricePerDay: "", pricePerWeek: "", quantity: "" });
  };

  const handleDeleteProduct = (id: string) => {
    toast.success("Product deleted successfully!");
  };

  const handleTogglePublish = (id: string) => {
    toast.success("Product visibility updated!");
  };

  const stats = [
    {
      title: "Total Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      change: "+23%",
      changeType: "positive" as const,
    },
    {
      title: "Active Rentals",
      value: activeRentals,
      icon: Package,
      change: `${activeRentals} items out`,
      changeType: "neutral" as const,
    },
    {
      title: "Total Products",
      value: totalProducts,
      icon: ShoppingBag,
      change: "4 published",
      changeType: "neutral" as const,
    },
    {
      title: "Total Orders",
      value: totalOrders,
      icon: BarChart3,
      change: "+12%",
      changeType: "positive" as const,
    },
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { variant: "default" | "secondary" | "outline" | "destructive"; label: string; icon: React.ComponentType<React.SVGProps<SVGSVGElement>> }> = {
      confirmed: { variant: "secondary", label: "Confirmed", icon: CheckCircle },
      picked_up: { variant: "default", label: "Picked Up", icon: Package },
      in_progress: { variant: "default", label: "In Progress", icon: Clock },
      returned: { variant: "secondary", label: "Returned", icon: CheckCircle },
      completed: { variant: "outline", label: "Completed", icon: CheckCircle },
    };
    const config = statusConfig[status] || { variant: "outline", label: status, icon: AlertCircle };
    const Icon = config.icon;
    return (
      <Badge variant={config.variant} className="flex items-center gap-1 w-fit">
        <Icon className="h-3 w-3" />
        {config.label}
      </Badge>
    );
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold">Welcome, {user?.name || 'Vendor'}</h1>
            <p className="mt-1 text-muted-foreground">Manage your rental products and track earnings</p>
          </div>
          <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Product</DialogTitle>
                <DialogDescription>Create a new rental product for your inventory</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Product Name *</Label>
                  <Input
                    id="name"
                    placeholder="Sony A7 IV Camera"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select value={newProduct.category} onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cameras">Cameras</SelectItem>
                      <SelectItem value="laptops">Laptops</SelectItem>
                      <SelectItem value="projectors">Projectors</SelectItem>
                      <SelectItem value="audio">Audio</SelectItem>
                      <SelectItem value="accessories">Accessories</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Professional full-frame mirrorless camera..."
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="pricePerHour">Price/Hour ($)</Label>
                    <Input
                      id="pricePerHour"
                      type="number"
                      placeholder="50"
                      value={newProduct.pricePerHour}
                      onChange={(e) => setNewProduct({ ...newProduct, pricePerHour: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="pricePerDay">Price/Day ($) *</Label>
                    <Input
                      id="pricePerDay"
                      type="number"
                      placeholder="350"
                      value={newProduct.pricePerDay}
                      onChange={(e) => setNewProduct({ ...newProduct, pricePerDay: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="pricePerWeek">Price/Week ($)</Label>
                    <Input
                      id="pricePerWeek"
                      type="number"
                      placeholder="1500"
                      value={newProduct.pricePerWeek}
                      onChange={(e) => setNewProduct({ ...newProduct, pricePerWeek: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="quantity">Quantity Available *</Label>
                  <Input
                    id="quantity"
                    type="number"
                    placeholder="5"
                    value={newProduct.quantity}
                    onChange={(e) => setNewProduct({ ...newProduct, quantity: e.target.value })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddProductOpen(false)}>Cancel</Button>
                <Button onClick={handleAddProduct}>Add Product</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span
                    className={`text-sm font-medium ${
                      stat.changeType === "positive" ? "text-success" : "text-muted-foreground"
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="font-display text-2xl font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Revenue Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="font-display">Revenue Trend</CardTitle>
                <CardDescription>Monthly revenue over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={monthlyRevenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Top Products */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-display">Top Performing Products</CardTitle>
                  <CardDescription>Most rented products</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={productPerformanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="rentals" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Recent Orders */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="font-display">Recent Orders</CardTitle>
                    <CardDescription>Latest rental orders</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab("orders")}>
                    View All
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockVendorOrders.slice(0, 3).map((order) => (
                      <div key={order.id} className="flex items-center justify-between rounded-lg border p-3">
                        <div>
                          <p className="font-medium">{order.customer}</p>
                          <p className="text-sm text-muted-foreground">{order.product}</p>
                        </div>
                        <div className="text-right">
                          {getStatusBadge(order.status)}
                          <p className="mt-1 font-semibold">${order.amount}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="products">
            <Card>
              <CardHeader>
                <CardTitle className="font-display">Product Inventory</CardTitle>
                <CardDescription>Manage your rental products</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockVendorProducts.map((product) => (
                    <div key={product.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-lg border p-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold">{product.name}</h3>
                          <Badge variant={product.isPublished ? "default" : "secondary"}>
                            {product.isPublished ? "Published" : "Draft"}
                          </Badge>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span>Category: {product.category}</span>
                          <span>Price: ${product.pricePerDay}/day</span>
                          <span>Available: {product.quantityAvailable}</span>
                          <span>Rentals: {product.totalRentals}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleTogglePublish(product.id)}>
                          {product.isPublished ? <Eye className="h-4 w-4" /> : <Upload className="h-4 w-4" />}
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => navigate(`/vendor/product/edit/${product.id}`, { state: { product } })}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDeleteProduct(product.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle className="font-display">All Orders</CardTitle>
                <CardDescription>Complete order history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockVendorOrders.map((order) => (
                    <div key={order.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-lg border p-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <p className="font-display font-semibold">{order.id}</p>
                          {getStatusBadge(order.status)}
                        </div>
                        <div className="mt-2 space-y-1">
                          <p className="text-sm font-medium">{order.customer}</p>
                          <p className="text-sm text-muted-foreground">{order.product}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {format(order.pickupDate, "MMM d")} - {format(order.returnDate, "MMM d, yyyy")}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <p className="font-display text-lg font-bold">${order.amount}</p>
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Revenue vs Orders Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-display">Revenue & Orders Correlation</CardTitle>
                  <CardDescription>Track growth patterns</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={monthlyRevenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Legend />
                      <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
                      <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#8b5cf6" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Category Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-display">Category Distribution</CardTitle>
                  <CardDescription>Revenue breakdown by category</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center">
                  <ResponsiveContainer width="100%" height={300}>
                    <RePieChart>
                      <Pie
                        data={categoryDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RePieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Earnings Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="font-display">Earnings Summary</CardTitle>
                <CardDescription>Detailed revenue breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockVendorProducts.map((product) => (
                    <div key={product.id} className="flex items-center justify-between rounded-lg border p-4">
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">{product.totalRentals} rentals</p>
                      </div>
                      <div className="text-right">
                        <p className="font-display text-lg font-bold">${product.revenue.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">${product.pricePerDay}/day</p>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center justify-between rounded-lg bg-primary/5 p-4 font-semibold">
                    <p>Total Earnings</p>
                    <p className="font-display text-xl">${mockVendorProducts.reduce((sum, p) => sum + p.revenue, 0).toLocaleString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default VendorDashboard;