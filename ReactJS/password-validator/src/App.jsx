import React, { useState } from "react";
import PasswordValidator from "../PasswordValidator";

export default function App() {
  const [isValid, setIsValid] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <PasswordValidator
        onPasswordChange={(_, valid) => setIsValid(valid)}
      />
      <button
        disabled={!isValid}
        className="mt-4 w-full max-w-md py-2.5 px-4 rounded-lg font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
      >
        Submit
      </button>
    </div>
  );
}
