import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { EditUserModal } from "@/components/editUserModal";
import { UserType, RoleType } from "@/types";

describe("EditUserModal", () => {
  const mockOnClose = jest.fn();
  const mockSetSelectedElement = jest.fn();
  const mockHandleUpdate = jest.fn();
  const mockSetRoleValue = jest.fn();

  const mockUser: UserType = {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phoneNumber: 1234567890,
    role: { id: 2, libelle: "Admin" },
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
    { id: 1, libelle: "User" },
    { id: 2, libelle: "Admin" },
  ];

  it("affiche le modal avec les données de l'utilisateur", () => {
    render(
      <EditUserModal
        isOpen={true}
        onClose={mockOnClose}
        selectedElement={mockUser}
        setSelectedElement={mockSetSelectedElement}
        elementRoles={mockRoles}
        handleUpdate={mockHandleUpdate}
        roleValue="2"
        setRoleValue={mockSetRoleValue}
      />
    );

    // Vérifie que les champs du formulaire contiennent les bonnes valeurs
    expect(screen.getByLabelText(/FirstName/i)).toHaveValue("John");
    expect(screen.getByLabelText(/LastName/i)).toHaveValue("Doe");
    expect(screen.getByLabelText(/Email/i)).toHaveValue("john.doe@example.com");
    expect(screen.getByLabelText(/PhoneNumber/i)).toHaveValue(1234567890);
    expect(screen.getByLabelText(/Adress/i)).toHaveValue("123 Street");
    expect(screen.getByLabelText(/City/i)).toHaveValue("New York");
    expect(screen.getByLabelText(/Country/i)).toHaveValue("USA");
    expect(screen.getByLabelText(/Zipcode/i)).toHaveValue(10001);
    expect(screen.getByText(/isActive/i)).toBeInTheDocument(); // Vérifie que la case à cocher "isActive" est présente
  });

  it("met à jour les valeurs du formulaire et soumet les données", () => {
    render(
      <EditUserModal
        isOpen={true}
        onClose={mockOnClose}
        selectedElement={mockUser}
        setSelectedElement={mockSetSelectedElement}
        elementRoles={mockRoles}
        handleUpdate={mockHandleUpdate}
        roleValue="1"
        setRoleValue={mockSetRoleValue}
      />
    );

    // Modifier le prénom
    const firstNameInput = screen.getByLabelText(/FirstName/i);
    fireEvent.change(firstNameInput, { target: { value: "Jane" } });
    expect(firstNameInput).toHaveValue("Jane");

    // Modifier le numéro de téléphone
    const phoneInput = screen.getByLabelText(/PhoneNumber/i);
    fireEvent.change(phoneInput, { target: { value: "9876543210" } });
    expect(phoneInput).toHaveValue(9876543210);

    // Modifier le rôle
    // const roleSelect = screen.getByRole("combobox", { name: /Role/i });
    // fireEvent.change(roleSelect, { target: { value: "1" } });
    // expect(mockSetRoleValue).toHaveBeenCalledWith("1");

    // Modifier l'état actif (checkbox)
    const isActiveCheckbox = screen.getByLabelText(/isActive/i); // Assurez-vous de bien cibler la case à cocher
    fireEvent.click(isActiveCheckbox);

    // Soumettre le formulaire
    const submitButton = screen.getByRole("button", { name: /Edit/i });
    fireEvent.click(submitButton);

    // Vérifier que handleUpdate est bien appelé avec les nouvelles valeurs
    expect(mockHandleUpdate).toHaveBeenCalledWith(1, {
      firstName: "Jane",
      lastName: "Doe",
      email: "john.doe@example.com",
      phoneNumber: "9876543210",
      roleId: 1, // Le rôle doit être 1, comme prévu
      adress: "123 Street",
      city: "New York",
      country: "USA",
      zipcode: "10001",
      isActive: false, // La case à cocher doit être activée
    });
  });



  it("ferme le modal et reset l'utilisateur sélectionné", () => {
    render(
      <EditUserModal
        isOpen={true}
        onClose={mockOnClose}
        selectedElement={mockUser}
        setSelectedElement={mockSetSelectedElement}
        elementRoles={mockRoles}
        handleUpdate={mockHandleUpdate}
        roleValue="2"
        setRoleValue={mockSetRoleValue}
      />
    );

    // Fermer le modal
    fireEvent.click(screen.getByRole("button", { name: /close/i }));

    expect(mockOnClose).toHaveBeenCalled();
    expect(mockSetSelectedElement).toHaveBeenCalledWith(null);
  });
});
