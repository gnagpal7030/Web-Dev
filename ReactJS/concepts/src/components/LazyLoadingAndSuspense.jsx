import { lazy, Suspense, useState } from "react";

// Helper to simulate network latency during demos
const withDelay = (importPromise, ms = 1500) =>
    new Promise((resolve) => setTimeout(resolve, ms)).then(() => importPromise);

// Lazy-loaded component (must be defined outside the parent component)
const LazyCart = lazy(() => withDelay(import("./Cart.jsx"), 1500));

const LazyLoadingAndSuspense = () => {
    const [showCart, setShowCart] = useState(false);

    return (
        <div className="p-6 space-y-4">
            <button
                type="button"
                onClick={() => setShowCart((prev) => !prev)}
                className="px-4 py-2 rounded bg-indigo-600 text-white font-medium hover:bg-indigo-700"
            >
                {showCart ? "Hide Cart" : "Load Cart"}
            </button>

            {showCart && (
                <Suspense
                    fallback={
                        <p className="text-sm text-gray-500">Loading cart chunk...</p>
                    }
                >
                    <LazyCart />
                </Suspense>
            )}
        </div>
    );
};

export default LazyLoadingAndSuspense;