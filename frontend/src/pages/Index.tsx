import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-equipment.jpg";
import { mockProducts, categories } from "@/data/mockData";
import ProductCard from "@/components/products/ProductCard";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  CreditCard,
  Package,
  Shield,
  Truck,
  Star,
} from "lucide-react";

const Index = () => {
  const featuredProducts = mockProducts.slice(0, 3);

  const features = [
    {
      icon: Clock,
      title: "Flexible Rentals",
      description: "Rent by hour, day, or week. Pay only for what you need.",
    },
    {
      icon: Shield,
      title: "Fully Insured",
      description: "All equipment covered. Rent with peace of mind.",
    },
    {
      icon: Truck,
      title: "Easy Pickup & Return",
      description: "Convenient locations with hassle-free processes.",
    },
    {
      icon: CreditCard,
      title: "Secure Payments",
      description: "Multiple payment options with full transparency.",
    },
  ];

  const stats = [
    { value: "5,000+", label: "Products" },
    { value: "10,000+", label: "Happy Customers" },
    { value: "99.9%", label: "On-time Delivery" },
    { value: "24/7", label: "Support" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent" />
        </div>
        <div className="container relative mx-auto px-4 py-20 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="animate-fade-in space-y-8">
              <Badge className="gradient-accent text-accent-foreground border-0 px-4 py-1.5">
                #1 Equipment Rental Platform
              </Badge>
              <h1 className="font-display text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl">
                Rent Premium Equipment{" "}
                <span className="text-gradient bg-gradient-to-r from-accent to-primary">
                  On Demand
                </span>
              </h1>
              <p className="text-lg text-primary-foreground/80 sm:text-xl">
                From cameras to laptops, projectors to audio gear — get the tools you need
                when you need them. Flexible pricing, easy booking.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products">
                  <Button variant="hero" size="xl">
                    Browse Equipment
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button
                    size="xl"
                    variant="outline"
                    className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    Create Account
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="h-10 w-10 rounded-full border-2 border-background bg-muted"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                    ))}
                  </div>
                  <p className="text-sm text-primary-foreground/70">
                    Trusted by 10,000+ customers
                  </p>
                </div>
              </div>
            </div>
            <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src={heroImage}
                  alt="Professional equipment for rent"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
              </div>
              <Card className="absolute -bottom-6 -left-6 animate-float border-0 shadow-xl">
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
                    <CheckCircle className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <p className="font-semibold">Instant Confirmation</p>
                    <p className="text-sm text-muted-foreground">Real-time availability</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b border-border bg-card py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="font-display text-3xl font-bold text-primary sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Why Choose RentFlow?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We make equipment rental simple, affordable, and reliable.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group border-border/50 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
              >
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-muted/50 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                Featured Equipment
              </h2>
              <p className="mt-2 text-muted-foreground">
                Popular items ready for your next project
              </p>
            </div>
            <Link to="/products">
              <Button variant="outline">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl gradient-hero p-8 sm:p-12 lg:p-16">
            <div className="absolute inset-0 opacity-30">
              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />
              <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />
            </div>
            <div className="relative mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold text-primary-foreground sm:text-4xl">
                Ready to Get Started?
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/80">
                Create your free account and start renting equipment today. No hidden fees,
                cancel anytime.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link to="/signup">
                  <Button variant="hero" size="xl" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/products">
                  <Button
                    size="xl"
                    variant="outline"
                    className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    Browse Equipment
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
