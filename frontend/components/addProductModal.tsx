import React from 'react';
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Input, Form } from "@heroui/react";
import { ProductType } from '@/types';
import { addProduct } from '@/services/productServices';

type AddProductModal = {
  isOpen: boolean;
  onClose: () => void;
};

export const AddProductModal: React.FC<AddProductModal> = ({ isOpen, onClose }) => {
  return (
    <>
      <Modal
        isOpen={isOpen}
        size="xl"

        className="self-center"
        onClose={onClose}
      >
        <ModalContent>
          <ModalHeader className="flex flex-col gap-1 text-xl font-bold">
            Add a Product
          </ModalHeader>
          <ModalBody className="flex justify-center items-center">
            <Form
              className="w-full max-w-xs flex flex-col gap-4"
              validationBehavior="native"
              onSubmit={(e) => {
                  e.preventDefault();
                  let data = Object.fromEntries(new FormData(e.currentTarget));
                  data.price = parseInt(data.price*100);
                  addProduct(data);
                  onClose();
                }}
            >
              {/* Name */}
              <Input
                isRequired
                errorMessage="Please enter a valid name"
                label="Name"
                labelPlacement="outside"
                name="name"
                placeholder="Enter the product name"
                type="text"
              />
              {/* Price */}
              <Input
                isRequired
                errorMessage="Please enter a valid price"
                label="Price"
                labelPlacement="outside"
                name="price"
                placeholder="Enter a price"
                type="number"
              />
              {/* NutritionalInfo */}
              <Input
                isRequired
                errorMessage="Please enter a valid nutritional information"
                label="NutritionalInfo"
                labelPlacement="outside"
                name="NutritionalInfo"
                placeholder="Enter a nutritional information"
                type="text"
              />
              {/* quantityInStock */}
              <Input
                isRequired
                disabled
                errorMessage="Please enter a valid quantity in stock"
                label="QuantityInStock"
                labelPlacement="outside"
                name="quantityInStock"
                placeholder="0"
                type="number"
              />
              {/* categoryId */}
              <Input
                isRequired
                errorMessage="Please enter a valid categoryId"
                label="CategoryId"
                labelPlacement="outside"
                name="categoryId"
                placeholder="Enter a category id"
                type="number"
              />
              {/* brandId */}
              <Input
                isRequired
                errorMessage="Please enter a valid brand id"
                label="BrandId"
                labelPlacement="outside"
                name="brandId"
                placeholder="Enter a brand id"
                type="number"
              />
              {/* barcode */}
              <Input
                isRequired
                errorMessage="Please enter a valid barcode"
                label="Barcode"
                labelPlacement="outside"
                name="barcode"
                placeholder="Enter a barcode"
                type="text"
              />
              {/* picture */}
              <Input
                isRequired
                errorMessage="Please enter a valid picture"
                label="Picture"
                labelPlacement="outside"
                name="picture"
                placeholder="Enter a picture"
                type="text"
              />

              <div className="flex gap-2">
                <Button color="primary" type="submit">
                  Add Product
                </Button>
              </div>
            </Form>
          </ModalBody>
          <ModalFooter></ModalFooter>
        </ModalContent>
      </Modal>
    </>

  );
}