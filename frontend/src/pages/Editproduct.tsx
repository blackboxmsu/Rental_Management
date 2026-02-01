import { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface ProductFormData {
  name: string;
  category: string;
  description: string;
  pricePerHour: string;
  pricePerDay: string;
  pricePerWeek: string;
  quantityAvailable: string;
  isPublished: boolean;
  image?: string;
}

const EditProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const productFromState = location.state?.product;

  const [formData, setFormData] = useState<ProductFormData>({
    name: "",
    category: "",
    description: "",
    pricePerHour: "",
    pricePerDay: "",
    pricePerWeek: "",
    quantityAvailable: "",
    isPublished: true,
    image: "",
  });

  useEffect(() => {
    // Load product data from location state or fetch from API
    if (productFromState) {
      setFormData({
        name: productFromState.name || "",
        category: productFromState.category || "",
        description: productFromState.description || "Professional rental equipment",
        pricePerHour: productFromState.pricePerHour?.toString() || "",
        pricePerDay: productFromState.pricePerDay?.toString() || "",
        pricePerWeek: productFromState.pricePerWeek?.toString() || "",
        quantityAvailable: productFromState.quantityAvailable?.toString() || "",
        isPublished: productFromState.isPublished ?? true,
        image: productFromState.image || "",
      });
    }
  }, [productFromState]);

  const handleChange = (field: keyof ProductFormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name || !formData.category || !formData.pricePerDay || !formData.quantityAvailable) {
      toast.error("Please fill in all required fields");
      return;
    }

    // In production, this would be an API call
    console.log("Saving product:", { id, ...formData });
    toast.success("Product updated successfully!");
    navigate("/vendor/dashboard");
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      // In production, this would be an API call
      console.log("Deleting product:", id);
      toast.success("Product deleted successfully!");
      navigate("/vendor/dashboard");
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            className="mb-4"
            onClick={() => navigate("/vendor/dashboard")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="font-display text-3xl font-bold">Edit Product</h1>
          <p className="mt-1 text-muted-foreground">
            Update your product details and pricing
          </p>
        </div>

        <form onSubmit={handleSave}>
          <div className="space-y-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle className="font-display">Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Product Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="e.g., Sony A7 IV Camera"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">
                    Category <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => handleChange("category", value)}
                  >
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cameras">Cameras</SelectItem>
                      <SelectItem value="Laptops">Laptops</SelectItem>
                      <SelectItem value="Projectors">Projectors</SelectItem>
                      <SelectItem value="Audio Equipment">Audio Equipment</SelectItem>
                      <SelectItem value="Video Equipment">Video Equipment</SelectItem>
                      <SelectItem value="Accessories">Accessories</SelectItem>
                      <SelectItem value="Lighting">Lighting</SelectItem>
                      <SelectItem value="Drones">Drones</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    placeholder="Describe your product..."
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="image">Image URL</Label>
                  <Input
                    id="image"
                    value={formData.image}
                    onChange={(e) => handleChange("image", e.target.value)}
                    placeholder="https://example.com/image.jpg"
                  />
                  {formData.image && (
                    <div className="mt-2">
                      <img
                        src={formData.image}
                        alt="Product preview"
                        className="w-full max-w-xs rounded-lg border"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Pricing */}
            <Card>
              <CardHeader>
                <CardTitle className="font-display">Pricing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="pricePerHour">Price per Hour ($)</Label>
                    <Input
                      id="pricePerHour"
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.pricePerHour}
                      onChange={(e) => handleChange("pricePerHour", e.target.value)}
                      placeholder="0.00"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pricePerDay">
                      Price per Day ($) <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="pricePerDay"
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.pricePerDay}
                      onChange={(e) => handleChange("pricePerDay", e.target.value)}
                      placeholder="0.00"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pricePerWeek">Price per Week ($)</Label>
                    <Input
                      id="pricePerWeek"
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.pricePerWeek}
                      onChange={(e) => handleChange("pricePerWeek", e.target.value)}
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">
                  Set competitive prices for different rental periods
                </p>
              </CardContent>
            </Card>

            {/* Inventory */}
            <Card>
              <CardHeader>
                <CardTitle className="font-display">Inventory & Availability</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="quantity">
                    Quantity Available <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="0"
                    value={formData.quantityAvailable}
                    onChange={(e) => handleChange("quantityAvailable", e.target.value)}
                    placeholder="0"
                    required
                  />
                  <p className="text-sm text-muted-foreground">
                    Number of units available for rent
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="published">Published</Label>
                    <p className="text-sm text-muted-foreground">
                      Make this product visible to customers
                    </p>
                  </div>
                  <Switch
                    id="published"
                    checked={formData.isPublished}
                    onCheckedChange={(checked) => handleChange("isPublished", checked)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex items-center justify-between gap-4">
              <Button
                type="button"
                variant="destructive"
                onClick={handleDelete}
                className="gap-2"
              >
                <Trash2 className="h-4 w-4" />
                Delete Product
              </Button>

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/vendor/dashboard")}
                >
                  Cancel
                </Button>
                <Button type="submit" className="gap-2">
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default EditProduct;