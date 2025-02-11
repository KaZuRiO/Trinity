import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "@testing-library/react";
import { AddProductModal } from "@/components/addProductModal";
import "@testing-library/jest-dom";

describe("AddProductModal Component", () => {
  const mockOnClose = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders the modal when open", async () => {
    await act(async () => {
      render(<AddProductModal isOpen={true} onClose={mockOnClose} />);
    });

    expect(screen.getByText("Add a Product")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /add product/i })
    ).toBeInTheDocument();
  });


  test("submits the form with correct data", async () => {
    await act(async () => {
      render(<AddProductModal isOpen={true} onClose={mockOnClose} />);
    });

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: "Test Product" },
    });
    fireEvent.change(screen.getByLabelText(/price/i), {
      target: { value: "10.99" },
    });
    fireEvent.change(screen.getByLabelText(/nutritionalinfo/i), {
      target: { value: "100 kcal" },
    });
    fireEvent.change(screen.getByLabelText(/categoryid/i), {
      target: { value: "1" },
    });
    fireEvent.change(screen.getByLabelText(/brandid/i), {
      target: { value: "2" },
    });
    fireEvent.change(screen.getByLabelText(/barcode/i), {
      target: { value: "123456789" },
    });
    fireEvent.change(screen.getByLabelText(/picture/i), {
      target: { value: "image.jpg" },
    });

    fireEvent.submit(screen.getByRole("button", { name: /add product/i }));

    await waitFor(() => {
      expect(screen.getByLabelText(/name/i)).toHaveValue("Test Product");
      expect(screen.getByLabelText(/price/i)).toHaveValue(10.99);
    });
  });
});
