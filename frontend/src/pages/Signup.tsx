import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Package, Eye, EyeOff, User, Store, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { useAuth, UserRole } from "../context/AuthContext";

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [userRole, setUserRole] = useState<UserRole>('customer');
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    companyName: "",
    gstin: "",
    password: "",
    confirmPassword: "",
    couponCode: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRoleChange = (value: UserRole) => {
    setUserRole(value);
    // Clear company-specific fields when switching roles
    if (value !== 'vendor') {
      setFormData((prev) => ({ 
        ...prev, 
        companyName: "", 
        gstin: "" 
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (formData.password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    // Validate GSTIN for vendors
    if (userRole === 'vendor' && !formData.gstin) {
      toast.error("GSTIN is required for vendors");
      return;
    }

    if (userRole === 'vendor' && !formData.companyName) {
      toast.error("Company name is required for vendors");
      return;
    }

    setIsLoading(true);
    
    try {
      await signup({
        role: userRole,
        name: formData.name,
        email: formData.email,
        password: formData.password,
        ...(userRole === 'vendor' && {
          companyName: formData.companyName,
          gstin: formData.gstin
        }),
        ...(userRole === 'customer' && formData.couponCode && {
          couponCode: formData.couponCode
        })
      });
      
      toast.success(`${userRole.charAt(0).toUpperCase() + userRole.slice(1)} account created successfully!`);
      
      // Redirect to login
      setTimeout(() => {
        navigate('/login');
      }, 1000);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      toast.error(message || 'Signup failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Decorative */}
      <div className="hidden lg:flex lg:flex-1 gradient-hero items-center justify-center p-12">
        <div className="max-w-md text-center text-primary-foreground">
          <h2 className="font-display text-3xl font-bold mb-4">
            {userRole === 'customer' && 'Join RentFlow Today'}
            {userRole === 'vendor' && 'Start Renting Your Products'}
            {userRole === 'admin' && 'Manage Your Rental Business'}
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            {userRole === 'customer' && 'Get access to thousands of professional equipment items for rent. Flexible pricing, easy booking.'}
            {userRole === 'vendor' && 'List your products, manage orders, and grow your rental business with our powerful platform.'}
            {userRole === 'admin' && 'Full control over your rental management system with comprehensive tools and analytics.'}
          </p>
          <div className="space-y-4 text-left">
            {userRole === 'customer' && [
              "Browse 5,000+ products",
              "Flexible hourly, daily, weekly rates",
              "Track orders in real-time",
              "Download invoices instantly",
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="h-6 w-6 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <span className="text-sm">✓</span>
                </div>
                <span>{feature}</span>
              </div>
            ))}
            {userRole === 'vendor' && [
              "Manage rental inventory",
              "Process orders efficiently",
              "Generate invoices automatically",
              "Track pickups and returns",
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="h-6 w-6 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <span className="text-sm">✓</span>
                </div>
                <span>{feature}</span>
              </div>
            ))}
            {userRole === 'admin' && [
              "Manage all users and vendors",
              "Configure system settings",
              "Access global analytics",
              "Generate comprehensive reports",
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="h-6 w-6 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <span className="text-sm">✓</span>
                </div>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
        <div className="w-full max-w-md py-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg gradient-primary">
              <Package className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display text-2xl font-bold">RentFlow</span>
          </Link>

          <Card className="border-0 shadow-lg">
            <CardHeader className="space-y-1">
              <CardTitle className="font-display text-2xl">Create an account</CardTitle>
              <CardDescription>
                Fill in your details to get started
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                {/* User Role Selection */}
                <div className="space-y-3">
                  <Label>Account Type *</Label>
                  <RadioGroup 
                    value={userRole} 
                    onValueChange={(value) => handleRoleChange(value as UserRole)}
                    className="grid grid-cols-3 gap-3"
                  >
                    <div>
                      <RadioGroupItem
                        value="customer"
                        id="customer"
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor="customer"
                        className="flex flex-col items-center justify-between rounded-lg border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                        <User className="mb-2 h-5 w-5" />
                        <span className="text-sm font-medium">Customer</span>
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem
                        value="vendor"
                        id="vendor"
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor="vendor"
                        className="flex flex-col items-center justify-between rounded-lg border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                        <Store className="mb-2 h-5 w-5" />
                        <span className="text-sm font-medium">Vendor</span>
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem
                        value="admin"
                        id="admin"
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor="admin"
                        className="flex flex-col items-center justify-between rounded-lg border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                        <ShieldCheck className="mb-2 h-5 w-5" />
                        <span className="text-sm font-medium">Admin</span>
                      </Label>
                    </div>
                  </RadioGroup>
                  <p className="text-xs text-muted-foreground">
                    {userRole === 'customer' && 'Rent products and manage your orders'}
                    {userRole === 'vendor' && 'Manage rental products and process orders'}
                    {userRole === 'admin' && 'Full system access and configuration'}
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Vendor-specific fields */}
                {userRole === 'vendor' && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name *</Label>
                      <Input
                        id="companyName"
                        name="companyName"
                        placeholder="Tech Solutions Inc."
                        value={formData.companyName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="gstin">GSTIN *</Label>
                      <Input
                        id="gstin"
                        name="gstin"
                        placeholder="27AABCT1234F1ZA"
                        value={formData.gstin}
                        onChange={handleChange}
                        required
                        pattern="[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}"
                      />
                      <p className="text-xs text-muted-foreground">
                        Required for invoicing (Format: 27AABCT1234F1ZA)
                      </p>
                    </div>
                  </>
                )}

                <div className="space-y-2">
                  <Label htmlFor="password">Password *</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      minLength={8}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Minimum 8 characters
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password *</Label>
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>

                {userRole === 'customer' && (
                  <div className="space-y-2">
                    <Label htmlFor="couponCode">Coupon Code (Optional)</Label>
                    <Input
                      id="couponCode"
                      name="couponCode"
                      placeholder="WELCOME10"
                      value={formData.couponCode}
                      onChange={handleChange}
                    />
                  </div>
                )}
              </CardContent>
              <CardFooter className="flex-col gap-4">
                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? "Creating account..." : "Create Account"}
                </Button>
                <p className="text-center text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <Link to="/login" className="font-medium text-primary hover:underline">
                    Sign in
                  </Link>
                </p>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Signup;