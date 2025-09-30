import { render, screen, fireEvent } from "@testing-library/react";
import CounterLifeCycle from "../src/components/CounterLifeCycle";

describe("CounterLifeCycle Component", () => {
  test("renders initial counter value", () => {
    render(<CounterLifeCycle />);
    expect(screen.getByText(/Counter Value: 0/i)).toBeInTheDocument();
  });

  test("increments counter when button is clicked", () => {
    render(<CounterLifeCycle />);
    const button = screen.getByText(/Increase Count/i);
    fireEvent.click(button);
    expect(screen.getByText(/Counter Value: 1/i)).toBeInTheDocument();
  });
});
