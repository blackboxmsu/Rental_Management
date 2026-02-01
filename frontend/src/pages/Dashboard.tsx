import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockOrders, mockInvoices } from "@/data/mockData";
import { useAuth } from "@/context/AuthContext";
import {
  Package,
  FileText,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Download,
  Eye,
  ArrowUpRight,
  Calendar,
  DollarSign,
  ShoppingBag,
} from "lucide-react";
import { format } from "date-fns";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const { user } = useAuth();

  const stats = [
    {
      title: "Total Orders",
      value: mockOrders.length,
      icon: ShoppingBag,
      change: "+12%",
      changeType: "positive" as const,
    },
    {
      title: "Active Rentals",
      value: mockOrders.filter((o) => o.status === "in_progress").length,
      icon: Package,
      change: "2 items",
      changeType: "neutral" as const,
    },
    {
      title: "Total Spent",
      value: `$${mockOrders.reduce((sum, o) => sum + o.totalAmount, 0).toLocaleString()}`,
      icon: DollarSign,
      change: "+8%",
      changeType: "positive" as const,
    },
    {
      title: "Pending Returns",
      value: mockOrders.filter((o) => o.status === "in_progress").length,
      icon: Clock,
      change: "2 days left",
      changeType: "warning" as const,
    },
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { variant: "default" | "secondary" | "outline" | "destructive"; label: string }> = {
      confirmed: { variant: "secondary", label: "Confirmed" },
      picked_up: { variant: "default", label: "Picked Up" },
      in_progress: { variant: "default", label: "In Progress" },
      returned: { variant: "secondary", label: "Returned" },
      completed: { variant: "outline", label: "Completed" },
      draft: { variant: "secondary", label: "Draft" },
      sent: { variant: "default", label: "Sent" },
      paid: { variant: "outline", label: "Paid" },
      partial: { variant: "destructive", label: "Partial" },
    };
    const config = statusConfig[status] || { variant: "outline", label: status };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold">Welcome, {user?.name || 'User'}</h1>
          <p className="mt-1 text-muted-foreground">Here's what's happening with your rentals</p>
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
                      stat.changeType === "positive"
                        ? "text-success"
                        : stat.changeType === "warning"
                        ? "text-warning"
                        : "text-muted-foreground"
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
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="invoices">Invoices</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Recent Orders */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="font-display">Recent Orders</CardTitle>
                    <CardDescription>Your latest rental orders</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab("orders")}>
                    View All
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockOrders.slice(0, 3).map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between rounded-lg border border-border p-4"
                      >
                        <div>
                          <p className="font-medium">{order.id}</p>
                          <p className="text-sm text-muted-foreground">
                            {format(order.createdAt, "MMM d, yyyy")}
                          </p>
                        </div>
                        <div className="text-right">
                          {getStatusBadge(order.status)}
                          <p className="mt-1 font-semibold">${order.totalAmount}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Invoices */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="font-display">Recent Invoices</CardTitle>
                    <CardDescription>Your latest invoices</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab("invoices")}>
                    View All
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockInvoices.map((invoice) => (
                      <div
                        key={invoice.id}
                        className="flex items-center justify-between rounded-lg border border-border p-4"
                      >
                        <div>
                          <p className="font-medium">{invoice.id}</p>
                          <p className="text-sm text-muted-foreground">
                            Due: {format(invoice.dueDate, "MMM d, yyyy")}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          {getStatusBadge(invoice.status)}
                          <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="font-display">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <Link to="/products">
                    <Button variant="outline" className="w-full justify-start h-auto py-4">
                      <Package className="mr-3 h-5 w-5" />
                      <div className="text-left">
                        <p className="font-medium">Browse Equipment</p>
                        <p className="text-xs text-muted-foreground">Find what you need</p>
                      </div>
                    </Button>
                  </Link>
                  <Link to="/cart">
                    <Button variant="outline" className="w-full justify-start h-auto py-4">
                      <ShoppingBag className="mr-3 h-5 w-5" />
                      <div className="text-left">
                        <p className="font-medium">View Cart</p>
                        <p className="text-xs text-muted-foreground">Check your quotation</p>
                      </div>
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full justify-start h-auto py-4">
                    <FileText className="mr-3 h-5 w-5" />
                    <div className="text-left">
                      <p className="font-medium">Download Invoice</p>
                      <p className="text-xs text-muted-foreground">Get your receipts</p>
                    </div>
                  </Button>
                  <Button variant="outline" className="w-full justify-start h-auto py-4">
                    <Calendar className="mr-3 h-5 w-5" />
                    <div className="text-left">
                      <p className="font-medium">Schedule Return</p>
                      <p className="text-xs text-muted-foreground">Plan your returns</p>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle className="font-display">All Orders</CardTitle>
                <CardDescription>Complete history of your rental orders</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg border border-border p-4"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <p className="font-display font-semibold">{order.id}</p>
                          {getStatusBadge(order.status)}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {format(order.pickupDate, "MMM d")} - {format(order.returnDate, "MMM d, yyyy")}
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            Paid: ${order.paidAmount} / ${order.totalAmount}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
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

          <TabsContent value="invoices">
            <Card>
              <CardHeader>
                <CardTitle className="font-display">All Invoices</CardTitle>
                <CardDescription>Your invoicing history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockInvoices.map((invoice) => (
                    <div
                      key={invoice.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg border border-border p-4"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <p className="font-display font-semibold">{invoice.id}</p>
                          {getStatusBadge(invoice.status)}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span>Order: {invoice.orderId}</span>
                          <span>Due: {format(invoice.dueDate, "MMM d, yyyy")}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Total Amount</p>
                          <p className="font-display text-lg font-bold">${invoice.totalAmount}</p>
                        </div>
                        <Button variant="outline" size="icon">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Dashboard;