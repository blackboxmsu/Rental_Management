import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/CartContext";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { format } from "date-fns";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, getTotalAmount, clearCart } = useCart();

  const subtotal = getTotalAmount();
  const tax = subtotal * 0.18; // 18% GST
  const securityDeposit = subtotal * 0.2; // 20% security deposit
  const total = subtotal + tax;

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
          <div className="mb-6 rounded-full bg-muted p-8">
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold">Your Cart is Empty</h1>
          <p className="mt-2 text-muted-foreground">
            Start adding items to create a quotation
          </p>
          <Link to="/products" className="mt-6">
            <Button variant="hero" size="lg">
              Browse Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold">Your Quotation</h1>
            <p className="mt-1 text-muted-foreground">
              {items.length} item{items.length !== 1 ? "s" : ""} in your cart
            </p>
          </div>
          <Button variant="outline" onClick={clearCart}>
            Clear Cart
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const diffTime = Math.abs(
                new Date(item.rentalEnd).getTime() - new Date(item.rentalStart).getTime()
              );
              let duration = "";
              let itemPrice = 0;

              switch (item.rentalType) {
                case "hourly": {
                  const hours = Math.ceil(diffTime / (1000 * 60 * 60));
                  duration = `${hours} hour${hours !== 1 ? "s" : ""}`;
                  itemPrice = item.product.pricePerHour * hours * item.quantity;
                  break;
                }
                case "daily": {
                  const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
                  duration = `${days} day${days !== 1 ? "s" : ""}`;
                  itemPrice = item.product.pricePerDay * days * item.quantity;
                  break;
                }
                case "weekly": {
                  const weeks = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 7)) || 1;
                  duration = `${weeks} week${weeks !== 1 ? "s" : ""}`;
                  itemPrice = item.product.pricePerWeek * weeks * item.quantity;
                  break;
                }
              }

              return (
                <Card key={item.product.id} className="overflow-hidden">
                  <div className="flex flex-col sm:flex-row">
                    <div className="aspect-video w-full sm:aspect-square sm:w-40 bg-muted">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <CardContent className="flex-1 p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-display font-semibold">{item.product.name}</h3>
                          <p className="text-sm text-muted-foreground">{item.product.category}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive hover:text-destructive"
                          onClick={() => removeFromCart(item.product.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="mt-4 grid gap-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Rental Period</span>
                          <span>
                            {format(new Date(item.rentalStart), "MMM d")} -{" "}
                            {format(new Date(item.rentalEnd), "MMM d, yyyy")}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Duration</span>
                          <span className="capitalize">{duration} ({item.rentalType})</span>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            disabled={item.quantity >= item.product.quantityAvailable}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <p className="font-display text-lg font-bold">
                          ${itemPrice.toLocaleString()}
                        </p>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="font-display">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax (18% GST)</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Security Deposit</span>
                  <span className="font-medium text-warning">
                    ${securityDeposit.toFixed(2)}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="font-display font-semibold">Total</span>
                  <span className="font-display text-xl font-bold">
                    ${total.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Security deposit is refundable upon return
                </p>
              </CardContent>
              <CardFooter className="flex-col gap-3">
                <Link to="/payment" className="w-full">
                  <Button variant="hero" size="lg" className="w-full">
                    Proceed to Payment
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/products" className="w-full">
                  <Button variant="outline" className="w-full">
                    Continue Shopping
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Cart;