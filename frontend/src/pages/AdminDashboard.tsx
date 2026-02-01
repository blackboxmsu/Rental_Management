import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useAuth } from "@/context/AuthContext";
import {
  Users,
  Store,
  Package,
  DollarSign,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Settings,
  Download,
  UserPlus,
  Edit,
  Trash2,
  Eye,
  ShieldCheck,
  Calendar,
} from "lucide-react";
import { format } from "date-fns";
import { LineChart, Line, BarChart, Bar, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, ComposedChart } from "recharts";
import { toast } from "sonner";

// Mock admin data
const mockVendors = [
  { id: "V001", name: "Tech Rentals Inc.", email: "tech@rentals.com", products: 12, revenue: 45600, status: "active", joinedDate: new Date("2025-06-15") },
  { id: "V002", name: "Pro Equipment Co.", email: "pro@equipment.com", products: 8, revenue: 32400, status: "active", joinedDate: new Date("2025-08-20") },
  { id: "V003", name: "Digital Solutions", email: "digital@solutions.com", products: 15, revenue: 58900, status: "active", joinedDate: new Date("2025-09-10") },
  { id: "V004", name: "Creative Tools Ltd.", email: "creative@tools.com", products: 6, revenue: 18200, status: "pending", joinedDate: new Date("2026-01-20") },
];

const mockCustomers = [
  { id: "C001", name: "John Doe", email: "john@company.com", orders: 15, spent: 12500, status: "active", joinedDate: new Date("2025-07-01") },
  { id: "C002", name: "Jane Smith", email: "jane@business.com", orders: 8, spent: 6800, status: "active", joinedDate: new Date("2025-09-15") },
  { id: "C003", name: "Bob Johnson", email: "bob@startup.com", orders: 22, spent: 18900, status: "active", joinedDate: new Date("2025-08-05") },
  { id: "C004", name: "Alice Williams", email: "alice@agency.com", orders: 12, spent: 9400, status: "active", joinedDate: new Date("2025-10-12") },
];

// Overall platform data
const platformRevenueData = [
  { month: 'Jul', revenue: 28500, orders: 42, customers: 28, vendors: 8 },
  { month: 'Aug', revenue: 35200, orders: 58, customers: 35, vendors: 10 },
  { month: 'Sep', revenue: 42800, orders: 72, customers: 45, vendors: 12 },
  { month: 'Oct', revenue: 51600, orders: 88, customers: 58, vendors: 14 },
  { month: 'Nov', revenue: 63400, orders: 106, customers: 72, vendors: 16 },
  { month: 'Dec', revenue: 78200, orders: 134, customers: 92, vendors: 18 },
  { month: 'Jan', revenue: 95600, orders: 168, customers: 115, vendors: 20 },
];

// Vendor performance comparison
const vendorPerformanceData = [
  { vendor: 'Tech Rentals', revenue: 45600, orders: 68, rating: 4.8 },
  { vendor: 'Pro Equipment', revenue: 32400, orders: 52, rating: 4.6 },
  { vendor: 'Digital Sol.', revenue: 58900, orders: 84, rating: 4.9 },
  { vendor: 'Creative Tools', revenue: 18200, orders: 28, rating: 4.5 },
];

// Revenue by category
const categoryRevenueData = [
  { name: 'Cameras', value: 35600, percentage: 30, fill: '#3b82f6' },
  { name: 'Laptops', value: 42300, percentage: 35, fill: '#8b5cf6' },
  { name: 'Projectors', value: 21200, percentage: 18, fill: '#10b981' },
  { name: 'Audio', value: 14800, percentage: 12, fill: '#f59e0b' },
  { name: 'Accessories', value: 6100, percentage: 5, fill: '#ef4444' },
];

// User growth data
const userGrowthData = [
  { month: 'Jul', customers: 28, vendors: 8 },
  { month: 'Aug', customers: 35, vendors: 10 },
  { month: 'Sep', customers: 45, vendors: 12 },
  { month: 'Oct', customers: 58, vendors: 14 },
  { month: 'Nov', customers: 72, vendors: 16 },
  { month: 'Dec', customers: 92, vendors: 18 },
  { month: 'Jan', customers: 115, vendors: 20 },
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [dateRange, setDateRange] = useState("last-6-months");
  const { user } = useAuth();

  const totalRevenue = platformRevenueData[platformRevenueData.length - 1].revenue;
  const totalOrders = platformRevenueData[platformRevenueData.length - 1].orders;
  const totalCustomers = mockCustomers.length;
  const totalVendors = mockVendors.length;
  const activeVendors = mockVendors.filter(v => v.status === 'active').length;

  const stats = [
    {
      title: "Total Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      change: "+22.5%",
      changeType: "positive" as const,
      description: "From all vendors",
    },
    {
      title: "Total Orders",
      value: totalOrders,
      icon: BarChart3,
      change: "+15.3%",
      changeType: "positive" as const,
      description: "Platform-wide",
    },
    {
      title: "Active Vendors",
      value: `${activeVendors}/${totalVendors}`,
      icon: Store,
      change: "4 pending",
      changeType: "neutral" as const,
      description: "Verified vendors",
    },
    {
      title: "Total Customers",
      value: totalCustomers,
      icon: Users,
      change: "+18.2%",
      changeType: "positive" as const,
      description: "Registered users",
    },
  ];

  const handleApproveVendor = (id: string) => {
    toast.success("Vendor approved successfully!");
  };

  const handleDeleteUser = (id: string) => {
    toast.success("User deleted successfully!");
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
      active: "default",
      pending: "secondary",
      suspended: "destructive",
    };
    return <Badge variant={variants[status] || "outline"}>{status}</Badge>;
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold flex items-center gap-2">
              <ShieldCheck className="h-8 w-8 text-primary" />
              Welcome, {user?.name || 'Admin'}
            </h1>
            <p className="mt-1 text-muted-foreground">System-wide analytics and management</p>
          </div>
          <div className="flex gap-2">
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last-30-days">Last 30 Days</SelectItem>
                <SelectItem value="last-3-months">Last 3 Months</SelectItem>
                <SelectItem value="last-6-months">Last 6 Months</SelectItem>
                <SelectItem value="last-year">Last Year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        stat.changeType === "positive"
                          ? "text-success flex items-center gap-1"
                          : "text-muted-foreground"
                      }`}
                    >
                      {stat.changeType === "positive" && <TrendingUp className="h-4 w-4" />}
                      {stat.change}
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="font-display text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Platform Revenue Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="font-display">Platform Revenue & Growth</CardTitle>
                <CardDescription>Overall platform performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <ComposedChart data={platformRevenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRevenue)" />
                    <Bar yAxisId="right" dataKey="orders" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* User Growth */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-display">User Growth</CardTitle>
                  <CardDescription>Customer and vendor acquisition</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={userGrowthData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Area type="monotone" dataKey="customers" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                      <Area type="monotone" dataKey="vendors" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Revenue by Category */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-display">Revenue by Category</CardTitle>
                  <CardDescription>Distribution across product categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RePieChart>
                      <Pie
                        data={categoryRevenueData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percentage }) => `${name} ${percentage}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryRevenueData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                    </RePieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Vendor Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="font-display">Top Vendor Performance</CardTitle>
                <CardDescription>Revenue and order comparison</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={vendorPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="vendor" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Bar yAxisId="left" dataKey="revenue" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                    <Bar yAxisId="right" dataKey="orders" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="vendors">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="font-display">Vendor Management</CardTitle>
                  <CardDescription>All registered vendors</CardDescription>
                </div>
                <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
                  <DialogTrigger asChild>
                    <Button className="gap-2">
                      <UserPlus className="h-4 w-4" />
                      Add Vendor
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Vendor</DialogTitle>
                      <DialogDescription>Register a new vendor account</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="vendorName">Vendor Name</Label>
                        <Input id="vendorName" placeholder="Tech Rentals Inc." />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="vendorEmail">Email</Label>
                        <Input id="vendorEmail" type="email" placeholder="vendor@company.com" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="vendorGSTIN">GSTIN</Label>
                        <Input id="vendorGSTIN" placeholder="27AABCT1234F1ZA" />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsAddUserOpen(false)}>Cancel</Button>
                      <Button onClick={() => { toast.success("Vendor added!"); setIsAddUserOpen(false); }}>Add Vendor</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockVendors.map((vendor) => (
                    <div key={vendor.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-lg border p-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold">{vendor.name}</h3>
                          {getStatusBadge(vendor.status)}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{vendor.email}</p>
                        <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span>{vendor.products} products</span>
                          <span>${vendor.revenue.toLocaleString()} revenue</span>
                          <span>Joined {format(vendor.joinedDate, "MMM d, yyyy")}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {vendor.status === 'pending' && (
                          <Button size="sm" onClick={() => handleApproveVendor(vendor.id)}>
                            Approve
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDeleteUser(vendor.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="customers">
            <Card>
              <CardHeader>
                <CardTitle className="font-display">Customer Management</CardTitle>
                <CardDescription>All registered customers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCustomers.map((customer) => (
                    <div key={customer.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-lg border p-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold">{customer.name}</h3>
                          {getStatusBadge(customer.status)}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{customer.email}</p>
                        <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span>{customer.orders} orders</span>
                          <span>${customer.spent.toLocaleString()} spent</span>
                          <span>Joined {format(customer.joinedDate, "MMM d, yyyy")}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDeleteUser(customer.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            {/* Detailed Revenue Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="font-display">Revenue Breakdown by Category</CardTitle>
                <CardDescription>Detailed financial analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categoryRevenueData.map((category) => (
                    <div key={category.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.fill }} />
                        <span className="font-medium">{category.name}</span>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="w-48 bg-gray-200 rounded-full h-2">
                          <div
                            className="h-2 rounded-full"
                            style={{ width: `${category.percentage}%`, backgroundColor: category.fill }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground w-16 text-right">{category.percentage}%</span>
                        <span className="font-display font-semibold w-24 text-right">${category.value.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                  <div className="pt-4 border-t flex items-center justify-between font-semibold">
                    <span>Total Revenue</span>
                    <span className="font-display text-xl">${categoryRevenueData.reduce((sum, cat) => sum + cat.value, 0).toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <div className="grid gap-6 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Average Order Value</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-display text-3xl font-bold">$569</p>
                  <p className="text-sm text-success flex items-center gap-1 mt-2">
                    <TrendingUp className="h-4 w-4" />
                    +8.2% from last month
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Customer Retention</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-display text-3xl font-bold">87%</p>
                  <p className="text-sm text-success flex items-center gap-1 mt-2">
                    <TrendingUp className="h-4 w-4" />
                    +3.5% from last month
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Platform Commission</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-display text-3xl font-bold">$9,560</p>
                  <p className="text-sm text-muted-foreground mt-2">10% of total revenue</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-display">Platform Settings</CardTitle>
                  <CardDescription>Configure system-wide settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Platform Commission Rate (%)</Label>
                    <Input type="number" defaultValue="10" />
                    <p className="text-xs text-muted-foreground">Percentage of each transaction</p>
                  </div>
                  <div className="space-y-2">
                    <Label>GST Rate (%)</Label>
                    <Input type="number" defaultValue="18" />
                    <p className="text-xs text-muted-foreground">Tax rate for all transactions</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Late Return Fee (per day)</Label>
                    <Input type="number" defaultValue="50" />
                    <p className="text-xs text-muted-foreground">Additional charge for late returns</p>
                  </div>
                  <Button>Save Settings</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-display">Product Categories</CardTitle>
                  <CardDescription>Manage product categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {['Cameras', 'Laptops', 'Projectors', 'Audio', 'Monitors', 'Accessories'].map((category) => (
                      <div key={category} className="flex items-center justify-between p-3 border rounded-lg">
                        <span>{category}</span>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full mt-4">
                      <UserPlus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default AdminDashboard;