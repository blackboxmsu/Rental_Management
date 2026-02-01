import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Product } from "@/types/rental";
import { useCart } from "@/context/CartContext";
import { CalendarIcon, Minus, Plus, ShoppingCart, Check } from "lucide-react";
import { format, addDays, addWeeks, addHours } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface RentalConfiguratorProps {
  product: Product;
}

const RentalConfigurator = ({ product }: RentalConfiguratorProps) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [rentalType, setRentalType] = useState<'hourly' | 'daily' | 'weekly'>('daily');
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(addDays(new Date(), 1));
  const [added, setAdded] = useState(false);

  const handleRentalTypeChange = (type: 'hourly' | 'daily' | 'weekly') => {
    setRentalType(type);
    switch (type) {
      case 'hourly': {
        setEndDate(addHours(startDate, 4));
        break;
      }
      case 'daily': {
        setEndDate(addDays(startDate, 1));
        break;
      }
      case 'weekly': {
        setEndDate(addWeeks(startDate, 1));
        break;
      }
    }
  };

  const calculatePrice = () => {
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    switch (rentalType) {
      case 'hourly': {
        const hours = Math.ceil(diffTime / (1000 * 60 * 60));
        return product.pricePerHour * hours * quantity;
      }
      case 'daily': {
        const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
        return product.pricePerDay * days * quantity;
      }
      case 'weekly': {
        const weeks = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 7)) || 1;
        return product.pricePerWeek * weeks * quantity;
      }
    }
  };

  const handleAddToCart = () => {
    if (quantity > product.quantityAvailable) {
      toast.error("Not enough stock available");
      return;
    }
    addToCart(product, quantity, rentalType, startDate, endDate);
    setAdded(true);
    toast.success("Added to cart!");
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="space-y-6 rounded-xl border border-border bg-card p-6">
      <div>
        <Label className="text-sm font-medium text-muted-foreground">Rental Type</Label>
  <Select value={rentalType} onValueChange={(v) => handleRentalTypeChange(v as 'hourly' | 'daily' | 'weekly')}>
          <SelectTrigger className="mt-2">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="hourly">Hourly (${product.pricePerHour}/hr)</SelectItem>
            <SelectItem value="daily">Daily (${product.pricePerDay}/day)</SelectItem>
            <SelectItem value="weekly">Weekly (${product.pricePerWeek}/week)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label className="text-sm font-medium text-muted-foreground">Start Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="mt-2 w-full justify-start text-left font-normal">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {format(startDate, "PPP")}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={startDate}
                onSelect={(date) => date && setStartDate(date)}
                disabled={(date) => date < new Date()}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div>
          <Label className="text-sm font-medium text-muted-foreground">End Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="mt-2 w-full justify-start text-left font-normal">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {format(endDate, "PPP")}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={endDate}
                onSelect={(date) => date && setEndDate(date)}
                disabled={(date) => date <= startDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div>
        <Label className="text-sm font-medium text-muted-foreground">Quantity</Label>
        <div className="mt-2 flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            disabled={quantity <= 1}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setQuantity(Math.min(product.quantityAvailable, quantity + 1))}
            disabled={quantity >= product.quantityAvailable}
          >
            <Plus className="h-4 w-4" />
          </Button>
          <span className="text-sm text-muted-foreground">
            ({product.quantityAvailable} available)
          </span>
        </div>
      </div>

      <div className="rounded-lg bg-muted/50 p-4">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Estimated Total</span>
          <span className="font-display text-2xl font-bold text-foreground">
            ${calculatePrice().toLocaleString()}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Taxes and security deposit calculated at checkout
        </p>
      </div>

      <Button
        size="lg"
        className={cn(
          "w-full transition-all",
          added ? "bg-success hover:bg-success" : ""
        )}
        variant={added ? "default" : "hero"}
        onClick={handleAddToCart}
        disabled={product.quantityAvailable === 0}
      >
        {added ? (
          <>
            <Check className="mr-2 h-5 w-5" />
            Added to Cart
          </>
        ) : (
          <>
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Quotation
          </>
        )}
      </Button>
    </div>
  );
};

export default RentalConfigurator;
