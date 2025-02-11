import { render, fireEvent, waitFor } from "@testing-library/react";
import { AddUserModal } from "@/components/addUserModal";
import { RoleType, UserType } from "@/types";
import React from "react";

describe("AddUserModal Component", () => {
  const mockOnClose = jest.fn();
  const mockSetSelectedElement = jest.fn();
  const mockHandleCreate = jest.fn();
  const mockSetRoleValue = jest.fn();

  const mockUser: UserType = {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phoneNumber: 1234567890,
    role: { id: 1, libelle: "Admin" },
    adress: "123 Street",
    city: "New York",
    country: "USA",
    zipcode: 10001,
    isActive: true,
    password: "",
    orders: {
      id: 0,
      product_list_id: 0,
      user_id: 0,
      valid: false,
    },
  };

  const mockRoles: RoleType[] = [
    { id: 1, libelle: "Admin" },
    { id: 2, libelle: "User" },
  ];

  test("submits the form with correct data", async () => {
    const { getByLabelText, getByRole } = render(
      <AddUserModal
        isOpen={true}
        onClose={mockOnClose}
        selectedElement={mockUser}
        setSelectedElement={mockSetSelectedElement}
        elementRoles={mockRoles}
        handleCreate={mockHandleCreate}
        roleValue="1"
        setRoleValue={mockSetRoleValue}
      />
    );

    fireEvent.change(getByLabelText("FirstName"), {
      target: { value: "Alice" },
    });
    fireEvent.change(getByLabelText("LastName"), {
      target: { value: "Smith" },
    });
    fireEvent.change(getByLabelText("Email"), {
      target: { value: "alice@example.com" },
    });

    fireEvent.click(getByRole("button", { name: /add user/i }));

    await waitFor(() => {
      expect(mockHandleCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          firstName: "Alice",
          lastName: "Smith",
          email: "alice@example.com",
          roleId: 1,
          isActive: true,
        })
      );
    });
  });
});
