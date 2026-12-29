import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App Test", () => {
    test("render check", () => {
        render(<App />);
        expect(screen.getByText("Vite + React")).toBeTruthy();

    });
});