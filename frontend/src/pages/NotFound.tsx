import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.warn(
      "User reached fallback page after checkout or invalid route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="max-w-md text-center rounded-2xl bg-background p-8 shadow-lg">
        <h1 className="mb-4 text-3xl font-bold text-green-600">
          Thank You! 🎉
        </h1>

        <p className="mb-3 text-lg text-foreground">
          Your checkout process is complete.
        </p>

        <p className="mb-6 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">
            Your Checkout was successful.
          </span>
        </p>

        <a
          href="/"
          className="inline-block rounded-lg bg-primary px-6 py-2 text-white hover:bg-primary/90 transition"
        >
          Go to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;