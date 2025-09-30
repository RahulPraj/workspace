import React from "react";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import CounterLifeCycle from "../Components/CounterLifeCycle";

// Mock console.log to track lifecycle calls
beforeEach(() => {
  jest.spyOn(console, "log").mockImplementation(() => {});
});

afterEach(() => {
  console.log.mockRestore();
  cleanup();
});

describe("CounterLifeCycle Component", () => {
  test("renders initial counter value", () => {
    render(<CounterLifeCycle />);
    expect(screen.getByText(/Counter Value: 0/i)).toBeInTheDocument();
    expect(console.log).toHaveBeenCalledWith("Constructor called");
    expect(console.log).toHaveBeenCalledWith("Render called");
    expect(console.log).toHaveBeenCalledWith("ComponentDidMount called");
  });

  test("increments counter when button is clicked", () => {
    render(<CounterLifeCycle />);
    const button = screen.getByText(/Increase Count/i);
    
    fireEvent.click(button);

    expect(screen.getByText(/Counter Value: 1/i)).toBeInTheDocument();
    expect(console.log).toHaveBeenCalledWith("ComponentDidUpdate called");
    expect(console.log).toHaveBeenCalledWith("Render called"); // Render is called again
  });

  test("calls componentWillUnmount on unmount", () => {
    const { unmount } = render(<CounterLifeCycle />);
    unmount();
    expect(console.log).toHaveBeenCalledWith("ComponentWillUnmount called");
  });
});
