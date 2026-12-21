
import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Testing from "./Testing";

// UNIT TESTING
describe("Unit Testing", () => {
    test("checks whether a string is valid", () => {
        const message = "Testing";

        expect(message).toBe("Testing");
    });
});

// COMPONENT TESTING
describe("Component Testing", () => {
    test("renders Testing component correctly", () => {
        render(<Testing />);

        expect(screen.getByText("Testing")).toBeInTheDocument();
    });
});
