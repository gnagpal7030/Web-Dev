import { Component, useState } from "react";

// 1. Minimal Error Boundary: catches render-phase errors thrown by child components.
class ErrorBoundary extends Component {
    state = { hasError: false };

    // Updates state so the next render shows the fallback UI instead of crashing the tree.
    static getDerivedStateFromError() {
        return { hasError: true };
    }

    // Logs the error for debugging or monitoring tools (e.g., Sentry).
    componentDidCatch(error, info) {
        console.error(error, info.componentStack);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div>
                    <p>Render failed.</p>
                    {/* Resetting state + parent flag lets the user retry without reloading. */}
                    <button
                        type="button"
                        onClick={() => {
                            this.setState({ hasError: false });
                            this.props.onReset?.();
                        }}
                    >
                        Retry
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

// 2. Child component that intentionally throws during render for demo purposes.
function RiskyCard({ crash }) {
    if (crash) throw new Error("Boom");
    return <p>Card OK</p>;
}

// 3. Demo parent showing both render-error boundaries and async try/catch.
export default function ErrorBoundariesAndCatchingErrors() {
    const [crash, setCrash] = useState(false);
    const [asyncError, setAsyncError] = useState("");

    // Event/async errors are NOT caught by ErrorBoundary; handle them with try/catch.
    const runAsync = async () => {
        setAsyncError("");
        try {
            await Promise.reject(new Error("API failed"));
        } catch (err) {
            setAsyncError(err.message);
        }
    };

    return (
        <div>
            <button type="button" onClick={() => setCrash(true)}>Crash Render</button>
            <button type="button" onClick={runAsync}>Fail Async</button>

            {asyncError && <p>Caught async: {asyncError}</p>}

            {/* Pass a reset callback so parent state stays in sync after Retry. */}
            <ErrorBoundary onReset={() => setCrash(false)}>
                <RiskyCard crash={crash} />
            </ErrorBoundary>
        </div>
    );
}