import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Product } from "@/types/rental";
import { Clock, Calendar, CalendarDays } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Card className="group overflow-hidden border-border/50 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge className="absolute left-3 top-3 bg-background/90 text-foreground backdrop-blur-sm">
          {product.category}
        </Badge>
        {product.quantityAvailable > 0 ? (
          <Badge className="absolute right-3 top-3 bg-success text-success-foreground">
            {product.quantityAvailable} Available
          </Badge>
        ) : (
          <Badge className="absolute right-3 top-3 bg-destructive text-destructive-foreground">
            Out of Stock
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="mb-2 font-display text-lg font-semibold text-foreground line-clamp-1">
          {product.name}
        </h3>
        <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>

        <div className="mb-4 space-y-1">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1 text-muted-foreground">
              <Clock className="h-3.5 w-3.5" /> Hourly
            </span>
            <span className="font-semibold text-foreground">${product.pricePerHour}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1 text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" /> Daily
            </span>
            <span className="font-semibold text-foreground">${product.pricePerDay}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1 text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5" /> Weekly
            </span>
            <span className="font-semibold text-foreground">${product.pricePerWeek}</span>
          </div>
        </div>

        <Link to={`/products/${product.id}`}>
          <Button className="w-full" variant="default">
            View Details
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
