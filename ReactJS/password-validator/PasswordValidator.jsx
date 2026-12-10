import { useState, useMemo } from "react";
import { Eye, EyeOff, Check, X } from "lucide-react";

export default function PasswordValidator({ onPasswordChange }) {
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    // Define validation rules
    const PASSWORD_RULES = [
        { id: 1, text: "At least 8 characters", test: (v) => v.length >= 8 },
        { id: 2, text: "At least 1 uppercase letter", test: (v) => /[A-Z]/.test(v) },
        { id: 3, text: "At least 1 lowercase letter", test: (v) => /[a-z]/.test(v) },
        { id: 4, text: "At least 1 number", test: (v) => /[0-9]/.test(v) },
        { id: 5, text: "At least 1 special character (!@#$%^&*)", test: (v) => /[^A-Za-z0-9]/.test(v) },
    ];

    const evaluatePassword = (val) =>
        PASSWORD_RULES.map((rule) => ({
            id: rule.id,
            text: rule.text,
            met: rule.test(val),
        }));

    const requirements = useMemo(() => evaluatePassword(password), [password]);

    // Calculate overall strength score (0 to 5)
    let matchedRequirements = requirements.filter((req) => req.met);
    let strengthScore = matchedRequirements.length;
    // const strengthScore = requirements.filter((req) => req.met).length;

    const getStrengthMeta = () => {
        if (password.length === 0) return { label: "", color: "bg-gray-200", textColor: "text-gray-500" };
        if (strengthScore <= 2) return { label: "Weak", color: "bg-red-500", textColor: "text-red-600" };
        if (strengthScore <= 4) return { label: "Medium", color: "bg-yellow-500", textColor: "text-yellow-600" };
        return { label: "Strong", color: "bg-emerald-500", textColor: "text-emerald-600" };
    };

    const { label, color, textColor } = getStrengthMeta();


    const handleChange = (e) => {
        const val = e.target.value;
        setPassword(val);

        const latestEvaluated = evaluatePassword(val);
        const strengthScore = latestEvaluated.filter((req) => req.met).length; // 0 to 5
        const isStrong = strengthScore === latestEvaluated.length;

        onPasswordChange(val, isStrong, strengthScore);
    };
    return (
        <div className="w-full max-w-md mx-auto p-6 bg-white rounded-xl shadow-md border border-gray-100">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                Create Password
            </label>

            {/* Input with Show/Hide Button */}
            <div className="relative">
                <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full px-4 py-2.5 pr-11 text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
                >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
            </div>

            {/* Strength Bar & Label */}
            {password.length > 0 && (
                <div className="mt-3">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-medium text-gray-500">Password strength</span>
                        <span className={`text-xs font-semibold ${textColor}`}>{label}</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className={`h-full transition-all duration-300 ${color}`}
                            style={{ width: `${(strengthScore / requirements.length) * 100}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Requirements Checklist */}
            <ul className="mt-4 space-y-2">
                {requirements.map((req) => (
                    <li key={req.id} className="flex items-center text-sm">
                        {req.met ? (
                            <Check className="w-4 h-4 text-emerald-500 mr-2 shrink-0" />
                        ) : (
                            <X className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
                        )}
                        <span className={req.met ? "text-gray-800 font-medium" : "text-gray-500"}>
                            {req.text}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
