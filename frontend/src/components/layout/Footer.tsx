import { Link } from "react-router-dom";
import { Package } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary">
                <Package className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold">RentFlow</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Professional equipment rental made simple. Rent what you need, when you need it.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-display font-semibold">Products</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/products?category=Cameras" className="hover:text-foreground transition-colors">Cameras</Link></li>
              <li><Link to="/products?category=Laptops" className="hover:text-foreground transition-colors">Laptops</Link></li>
              <li><Link to="/products?category=Projectors" className="hover:text-foreground transition-colors">Projectors</Link></li>
              <li><Link to="/products?category=Audio" className="hover:text-foreground transition-colors">Audio Equipment</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
              <li><Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display font-semibold">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/help" className="hover:text-foreground transition-colors">Help Center</Link></li>
              <li><Link to="/faq" className="hover:text-foreground transition-colors">FAQ</Link></li>
              <li><a href="mailto:support@rentflow.com" className="hover:text-foreground transition-colors">support@rentflow.com</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} RentFlow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
