import React from 'react';
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Image } from "@heroui/react";
import { ProductType } from '@/types';

type ViewProductModal = {
  isOpen: boolean;
  onClose: () => void;
  selectedElement: ProductType | null;
  setSelectedElement: (data: ProductType | null) => void;

};

export const ViewProductModal: React.FC<ViewProductModal> = ({ isOpen, onClose, selectedElement, setSelectedElement }) => {
  return (
    <>
      <Modal
        isOpen={isOpen}
        size="5xl"
        className="self-center"
        onClose={() => {
          onClose();
          setSelectedElement(null);
        }}
      >
        <ModalContent>
          <ModalHeader className="flex flex-col gap-1 text-xl font-bold">
            {selectedElement?.name}
          </ModalHeader>
          <ModalBody>
            <div className="grid grid-cols-2 grid-rows-1">
              <Image
                isZoomed
                className="p-6"
                alt={selectedElement?.name}
                src={selectedElement?.picture}
                width={320}
              />
              <div className="pt-6">
                <p className="text-xl font-bold">
                  {selectedElement?.price/100} € <br />
                  <br />
                </p>
                <p className="text-large font-serif">
                  {selectedElement?.brand.libelle} <br />
                  <br />
                </p>
                <p>
                  Quantity: {selectedElement?.quantityInStock}
                  <br />
                  <br />
                </p>
                <p>
                  {selectedElement?.category.libelle}
                  <br />
                  <br />
                </p>

                <p className="font-bold">Nutritional Information: </p>
                <p className="text-small"> {selectedElement?.nutritionalInfo}</p>
              </div>
              <p></p>
            </div>
          </ModalBody>
          <ModalFooter></ModalFooter>
        </ModalContent>
      </Modal>
    </>

  );
}