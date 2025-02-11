import { render, screen, fireEvent, act, waitFor } from "@testing-library/react";
import { ViewProductModal } from "@/components/viewProductModal";
import { ProductType } from "@/types";
import "@testing-library/jest-dom";

describe("ViewProductModal Component", () => {
  const mockOnClose = jest.fn();
  const mockSetSelectedElement = jest.fn();

  const mockProduct: ProductType = {
    id: 1,
    name: "Test Product",
    price: 11.99,
    nutritionalInfo: "100 kcal",
    quantityInStock: 20,
    category: { id: 1, libelle: "Test Category", products: [] },
    brand: { id: 1, libelle: "Test Brand", products: [] },
    barcode: "123456789",
    picture: "image.jpg",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders the modal when open", async () => {
    await act(async () => {
      render(
        <ViewProductModal
          isOpen={true}
          onClose={mockOnClose}
          selectedElement={mockProduct}
          setSelectedElement={jest.fn()}
        />
      );
    });

    await waitFor(() => {
      expect(screen.getByText("Test Product")).toBeInTheDocument();
      expect(screen.getByText(/11.99/i)).toBeInTheDocument();
      expect(screen.getByText("100 kcal")).toBeInTheDocument();
      expect(screen.getByText(/10/i)).toBeInTheDocument();
      expect(screen.getByText("Test Category")).toBeInTheDocument();
      expect(screen.getByText("Test Brand")).toBeInTheDocument();
    });
  });


  test("closes the modal when close button is clicked", async () => {
    await act(async () => {
      render(
        <ViewProductModal
          isOpen={true}
          onClose={mockOnClose}
          selectedElement={mockProduct} // Utilise selectedElement ici
          setSelectedElement={mockSetSelectedElement}
        />
      );
    });

    fireEvent.click(screen.getByRole("button", { name: /close/i }));

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
});
