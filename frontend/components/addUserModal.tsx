import React from 'react';
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Input, Form, Select, SelectItem, Checkbox } from "@heroui/react";
import { UserType, RoleType } from '@/types';
import { useState, useEffect } from "react";

type AddUserModalProps = {
  isOpen: boolean;
  onClose: () => void;
  selectedElement: UserType | null;
  setSelectedElement: (data: UserType | null) => void;
  elementRoles: RoleType[];
  handleCreate: (data: object) => void;
  roleValue: string;
  setRoleValue: (data: string) => void;
};

export const AddUserModal: React.FC<AddUserModalProps> = ({ isOpen, onClose, selectedElement, setSelectedElement, elementRoles, handleCreate, roleValue, setRoleValue }) => {
  const [isActive, setIsActive] = useState<boolean>(
    selectedElement?.isActive || false
  );

  useEffect(() => {
    if (selectedElement) {
      setIsActive(selectedElement.isActive);
    }
  }, [selectedElement]);

  return (
    <Modal
      isOpen={isOpen}
      scrollBehavior="inside"
      className="self-center"
      onClose={() => {
        onClose()
        setSelectedElement(null)
      }}
    >
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1 text-xl font-bold">
          Add a User
        </ModalHeader>
        <ModalBody className="flex flex-col">
          <Form
            className="w-full max-w-lg flex flex-col gap-4"
            validationBehavior="native"
            onSubmit={(e) => {
              e.preventDefault();
              const formData = Object.fromEntries(new FormData(e.currentTarget));
              const data = {
                ...formData,
                price: Number(formData.price) * 100,
                roleId: Number(roleValue),
                isActive
              };
              console.log(data);
              handleCreate(data)
            }}
          >
            {/* FirstName */}
            <Input
              isRequired
              errorMessage="Please enter a valid firstName"
              label="FirstName"
              labelPlacement="outside"
              defaultValue={selectedElement?.firstName}
              name="firstName"
              placeholder="Enter a user firstName"
              type="text"
            />

            {/* LastName */}
            <Input
              isRequired
              errorMessage="Please enter a valid lastName"
              label="LastName"
              labelPlacement="outside"
              defaultValue={selectedElement?.lastName}
              name="lastName"
              placeholder="Enter a user lastName"
              type="text"
            />

            {/* Email */}
            <Input
              isRequired
              errorMessage="Please enter a valid email"
              label="Email"
              labelPlacement="outside"
              defaultValue={selectedElement?.email}
              name="email"
              placeholder="Enter a user email"
              type="email"
            />
            {/* Password */}
            <Input
              isRequired
              errorMessage="Please enter a valid password"
              label="Password"
              labelPlacement="outside"
              defaultValue={selectedElement?.email}
              name="password"
              placeholder="Enter a user password"
              type="password"
            />

            {/* PhoneNumber */}
            <Input
              errorMessage="Please enter a valid quantity phoneNumber"
              label="PhoneNumber"
              labelPlacement="outside"
              defaultValue={selectedElement?.phoneNumber?.toString() || ''}
              name="phoneNumber"
              placeholder="Enter a phone number"
              type="number"
            />

            {/* Role */}
            <Select
              isRequired
              label="Role"
              labelPlacement="outside"
              placeholder={selectedElement?.role?.libelle || 'Select a role'}
              defaultSelectedKeys={[selectedElement?.role?.id || ""]}
              selectedKeys={[roleValue]}
              onChange={(e: any) => {
                setRoleValue(e.target.value);
              }}
            >
              {elementRoles.map((role) => (
                <SelectItem key={role.id} value={role.id}>{role.libelle}</SelectItem>
              ))}
            </Select>

            {/* Adress */}
            <Input
              errorMessage="Please enter a valid adress"
              label="Adress"
              labelPlacement="outside"
              defaultValue={selectedElement?.adress}
              name="adress"
              placeholder="Enter a adress"
              type="text"
            />

            {/* City */}
            <Input
              errorMessage="Please enter a valid city"
              label="City"
              labelPlacement="outside"
              defaultValue={selectedElement?.city}
              name="city"
              placeholder="Enter a city"
              type="text"
            />

            {/* Country */}
            <Input
              errorMessage="Please enter a valid country"
              label="Country"
              labelPlacement="outside"
              defaultValue={selectedElement?.country}
              name="country"
              placeholder="Enter a country"
              type="text"
            />

            {/* Zipcode */}
            <Input
              errorMessage="Please enter a valid zipcode"
              label="Zipcode"
              labelPlacement="outside"
              defaultValue={selectedElement?.zipcode ? selectedElement?.zipcode.toString() : ''}
              name="zipcode"
              placeholder="Enter a zipcode"
              type="number"
            />

            {/* isActive */}
            <Checkbox
              isSelected={isActive}
              onValueChange={setIsActive}
            >isActive</Checkbox>

            {/* Button Add User */}
            <div className="flex gap-2">
              <Button color="primary" type="submit">
                Add User
              </Button>
            </div>

          </Form>
        </ModalBody>
        <ModalFooter></ModalFooter>
      </ModalContent>
    </Modal>
  );
};
