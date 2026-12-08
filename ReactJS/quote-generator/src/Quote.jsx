import { useState, useEffect } from "react";

export default function QuoteGenerator() {
    const [quoteData, setQuoteData] = useState({
        quote: "Loading inspiration...",
        author: "",
    });

    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState(false);

    const fetchQuote = async () => {
        setLoading(true);
        setCopied(false);
        try {
            const response = await fetch("/api/random");
            if (!response.ok) {
                throw new Error("Failed to fetch quote");
            }
            const data = await response.json();
            setQuoteData({ quote: data[0].q, author: data[0].a });
        } catch (error) {
            console.log("error", error);
            setQuoteData({
                quote: "The best way to predict the future is to create it.",
                author: "Peter Drucker",
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuote();
    }, []);

    const handleCopy = () => {
        navigator.clipboard.writeText(`"${quoteData.quote}" — ${quoteData.author}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-amber-50 from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4">
            <div className="w-full max-w-xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl text-black transition-all">
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-semibold uppercase tracking-widest text-indigo-300 bg-indigo-500/20 px-3 py-1 rounded-full">
                        Daily Inspiration
                    </span>
                    <span className="text-4xl text-indigo-400/50 font-serif leading-none">
                        &ldquo;
                    </span>
                </div>

                {/* Quote Content */}
                <div className="min-h-[120px] flex flex-col justify-center">
                    {loading ? (
                        <div className="space-y-3 animate-pulse">
                            <div className="h-4 bg-white/20 rounded w-full"></div>
                            <div className="h-4 bg-white/20 rounded w-5/6"></div>
                            <div className="h-3 bg-white/10 rounded w-1/3 mt-4"></div>
                        </div>
                    ) : (
                        <>
                            <blockquote className="text-xl sm:text-2xl font-medium leading-relaxed text-black-100">
                                &ldquo;{quoteData.quote}&rdquo;
                            </blockquote>
                            <p className="mt-4 text-sm sm:text-base font-medium text-indigo-300">
                                — {quoteData.author}
                            </p>
                        </>
                    )}
                </div>

                {/* Divider */}
                <hr className="my-6 border-black/10" />

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={handleCopy}
                            disabled={loading}
                            className="px-4 py-2 text-sm font-medium rounded-lg bg-black/10 hover:bg-black/30 active:scale-95 transition disabled:opacity-50"
                        >
                            {copied ? "✓ Copied" : "Copy"}
                        </button>
                    </div>

                    <button
                        onClick={fetchQuote}
                        disabled={loading}
                        className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-amber-300 hover:bg-amber-600 active:scale-95 transition shadow-lg shadow-indigo-500/30 disabled:opacity-50"
                    >
                        {loading ? "Fetching..." : "New Quote"}
                    </button>
                </div>
            </div>
        </div>
    );
}
