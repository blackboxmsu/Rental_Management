import { useParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import RentalConfigurator from "@/components/products/RentalConfigurator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { mockProducts } from "@/data/mockData";
import { ArrowLeft, CheckCircle, Clock, Calendar, CalendarDays, Star } from "lucide-react";

const ProductDetail = () => {
  const { id } = useParams();
  const product = mockProducts.find((p) => p.id === id);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
          <h1 className="font-display text-2xl font-bold">Product Not Found</h1>
          <p className="mt-2 text-muted-foreground">
            The product you're looking for doesn't exist.
          </p>
          <Link to="/products" className="mt-4">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Products
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link
            to="/products"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Link>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              <Badge className="absolute left-4 top-4 bg-background/90 text-foreground backdrop-blur-sm">
                {product.category}
              </Badge>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(24 reviews)</span>
              </div>
              <h1 className="font-display text-3xl font-bold sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">{product.description}</p>
            </div>

            {/* Pricing Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <Clock className="mx-auto mb-2 h-5 w-5 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Hourly</p>
                <p className="font-display text-2xl font-bold">${product.pricePerHour}</p>
              </div>
              <div className="rounded-xl border-2 border-primary bg-primary/5 p-4 text-center">
                <Calendar className="mx-auto mb-2 h-5 w-5 text-primary" />
                <p className="text-sm text-primary">Daily</p>
                <p className="font-display text-2xl font-bold text-primary">
                  ${product.pricePerDay}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <CalendarDays className="mx-auto mb-2 h-5 w-5 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Weekly</p>
                <p className="font-display text-2xl font-bold">${product.pricePerWeek}</p>
              </div>
            </div>

            {/* Availability */}
            <div className="flex items-center gap-2">
              {product.quantityAvailable > 0 ? (
                <>
                  <CheckCircle className="h-5 w-5 text-success" />
                  <span className="font-medium text-success">
                    {product.quantityAvailable} units available
                  </span>
                </>
              ) : (
                <span className="font-medium text-destructive">Out of Stock</span>
              )}
            </div>

            <Separator />

            {/* Attributes */}
            {product.attributes.length > 0 && (
              <div>
                <h3 className="mb-3 font-display font-semibold">Specifications</h3>
                <div className="space-y-2">
                  {product.attributes.map((attr, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded-lg bg-muted/50 px-4 py-2"
                    >
                      <span className="text-muted-foreground">{attr.name}</span>
                      <span className="font-medium">{attr.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Separator />

            {/* Rental Configurator */}
            <RentalConfigurator product={product} />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetail;
