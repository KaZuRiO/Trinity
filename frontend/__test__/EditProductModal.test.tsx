import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "@testing-library/react";
import { EditProductModal } from "@/components/editProductModal";
import "@testing-library/jest-dom";
import { BrandType, CategoryType, ProductType } from "@/types";

describe("EditProductModal Component", () => {
  const mockOnClose = jest.fn();
  const mockSetSelectedElement = jest.fn();
  const mockSetBrandValue = jest.fn();
  const mockSetCategoryValue = jest.fn();
  const mockHandleUpdate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });
  const mockProduct: ProductType = {
    id: 1,
    name: "Nutella",
    price: 10,
    nutritionalInfo: "Pate a tartine",
    quantityInStock: 1,
    category: {
      id: 1,
      libelle: "Pate a tartine",
      products: [],
    },
    brand: {
      id: 1,
      libelle: "Nutella",
      products: [],
    },
    barcode: "1231",
    picture: "image.jpg",
  };
  const mockBrand: BrandType[] = [
    {
      id: 1,
      libelle: "Nutella",
      products: [
        {
          id: 1,
          name: "Nutella",
          price: 10,
          nutritionalInfo: "Pate a tartine",
          quantityInStock: 1,
          category: {
            id: 1,
            libelle: "Pate a tartine",
            products: [],
          },
          brand: {
            id: 1,
            libelle: "Nutella",
            products: [],
          },
          barcode: "1231",
          picture:
            "https://www.nutella.com/fr/sites/nutella20_fr/files/2020-07/nutella_400g.png",
        },
      ],
    },
  ];

  const mockCategoryType: CategoryType[] = [
    {
      id: 1,
      libelle: "Pate a tartine",
      products: [
        {
          id: 1,
          name: "Nutella",
          price: 10,
          nutritionalInfo: "Pate a tartine",
          quantityInStock: 1,
          category: {
            id: 1,
            libelle: "Pate a tartine",
            products: [],
          },
          brand: {
            id: 1,
            libelle: "Nutella",
            products: [],
          },
          barcode: "1231",
          picture:
            "https://www.nutella.com/fr/sites/nutella20_fr/files/2020-07/nutella_400g.png",
        },
      ],
    },
  ];

  test("renders the modal when open", async () => {
    await act(async () => {
      render(
        <EditProductModal
          isOpen={true}
          onClose={mockOnClose}
          selectedElement={mockProduct}
          setSelectedElement={mockSetSelectedElement}
          categoryValue="1"
          setCategoryValue={mockSetCategoryValue}
          brandValue="1"
          setBrandValue={mockSetBrandValue}
          handleUpdate={mockHandleUpdate}
          elementCategories={mockCategoryType}
          elementBrands={mockBrand}
        />
      );
    });

    expect(screen.getByText("Edit a Product")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /edit/i })).toBeInTheDocument();
  });

  test("submits the form with correct data", async () => {
    await act(async () => {
      render(
        <EditProductModal
          isOpen={true}
          onClose={mockOnClose}
          selectedElement={mockProduct}
          setSelectedElement={mockSetSelectedElement}
          categoryValue="1"
          setCategoryValue={mockSetCategoryValue}
          brandValue="1"
          setBrandValue={mockSetBrandValue}
          handleUpdate={mockHandleUpdate}
          elementCategories={mockCategoryType}
          elementBrands={mockBrand}
        />
      );
    });

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: "Nutella" },
    });
    fireEvent.change(screen.getByLabelText(/price/i), {
      target: { value: "10" },
    });
    fireEvent.change(screen.getByLabelText(/nutritionalinfo/i), {
      target: { value: "Pate a tartine" },
    });
    // fireEvent.change(screen.getByLabelText(/categoryid/i), {
    //   target: { value: "1" },
    // });
    // fireEvent.change(screen.getByLabelText(/brandid/i), {
    //   target: { value: "1" },
    // });
    fireEvent.change(screen.getByLabelText(/barcode/i), {
      target: { value: "1231" },
    });
    fireEvent.change(screen.getByLabelText(/picture/i), {
      target: { value: "image.jpg" },
    });

    fireEvent.submit(screen.getByRole("button", { name: /edit/i }));

    await waitFor(() => {
      expect(screen.getByLabelText(/name/i)).toHaveValue("Nutella");
      expect(screen.getByLabelText(/price/i)).toHaveValue(10);
    });
  });
});
