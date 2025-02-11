import React from 'react';
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Input, Form, Select, SelectItem } from "@heroui/react";
import { BrandType, CategoryType, ProductType } from '@/types';

type EditProductModal = {
	isOpen: boolean;
	onClose: () => void;
	selectedElement: ProductType | null;
	setSelectedElement: (data: ProductType | null) => void;
	categoryValue: (string);
	setCategoryValue: (data: string) => void;
	brandValue: (string);
	setBrandValue: (data: string) => void;
	handleUpdate: (productId: number, data: object) => void;
	elementCategories: (CategoryType[]);
	elementBrands: (BrandType[]);
};

export const EditProductModal: React.FC<EditProductModal> = ({ isOpen, onClose, selectedElement, setSelectedElement, categoryValue, setCategoryValue, brandValue, setBrandValue, handleUpdate, elementCategories, elementBrands }) => {
	return (
		<>
			<Modal
				isOpen={isOpen}
				size="xl"
				className="self-center"
				onClose={() => {
					onClose()
					setSelectedElement(null);
				}}
			>
				<ModalContent>
					<ModalHeader className="flex flex-col gap-1 text-xl font-bold">
						Edit a Product
					</ModalHeader>
					<ModalBody className="flex justify-center items-center">
						<Form
							className="w-full max-w-xs flex flex-col gap-4"
							validationBehavior="native"
							onSubmit={(e) => {
								e.preventDefault();
								const formData = Object.fromEntries(new FormData(e.currentTarget));
								const data = {
									...formData,
									price: Number(formData.price) * 100,
									categoryId: categoryValue,
									brandId: brandValue
								};
								handleUpdate(selectedElement!.id, data)
							}}
						>
							{/* Name */}
							<Input
								errorMessage="Please enter a valid name"
								label="Name"
								labelPlacement="outside"
								defaultValue={selectedElement?.name}
								name="name"
								placeholder="Enter the product name"
								type="text"
							/>
							{/* Price */}
							<Input
								errorMessage="Please enter a valid price"
								label="Price"
								labelPlacement="outside"
								defaultValue={(parseFloat(selectedElement?.price/100)).toString()}
								name="price"
								placeholder="Enter a price"
								type="number"
							/>
							{/* NutritionalInfo */}
							<Input
								errorMessage="Please enter a valid nutritional information"
								label="NutritionalInfo"
								labelPlacement="outside"
								defaultValue={selectedElement?.nutritionalInfo}
								name="NutritionalInfo"
								placeholder="Enter a nutritional information"
								type="text"
							/>
							{/* quantityInStock */}
							<Input
								errorMessage="Please enter a valid quantity in stock"
								label="QuantityInStock"
								labelPlacement="outside"
								defaultValue={selectedElement?.quantityInStock.toString()}
								name="quantityInStock"
								type="number"
							/>

							{/* categoryId */}
							<Select
								isRequired
								className="max-w-xs"
								label="Category"
								labelPlacement="outside"
								placeholder={selectedElement?.category?.libelle || "Select a category"}
								defaultSelectedKeys={[selectedElement?.category?.id || ""]}
								selectedKeys={[categoryValue]}
								onChange={(e: any) => {
									setCategoryValue(e.target.value);
								}}
							>
								{elementCategories.map((category) => (
									<SelectItem key={category.id} value={category.id}>{category.libelle}</SelectItem>
								))}
							</Select>

							{/* brandId */}
							<Select
								isRequired
								className="max-w-xs"
								label="Brand"
								labelPlacement="outside"
								selectedKeys={[brandValue]}
								onChange={(e: any) => {
									setBrandValue(e.target.value);
								}}
								placeholder={selectedElement?.brand?.libelle || "Select a brand"}
								defaultSelectedKeys={[selectedElement?.brand.id || ""]}
							>
								{elementBrands.map((brand) => (
									<SelectItem key={brand.id} value={brand.id}>
										{brand.libelle}
									</SelectItem>
								))}
							</Select>

							{/* barcode */}
							<Input
								errorMessage="Please enter a valid barcode"
								label="Barcode"
								labelPlacement="outside"
								defaultValue={selectedElement?.barcode}
								name="barcode"
								placeholder="Enter a barcode"
								type="text"
							/>

							{/* picture */}
							<Input
								errorMessage="Please enter a valid picture"
								label="Picture"
								labelPlacement="outside"
								defaultValue={selectedElement?.picture}
								name="picture"
								placeholder="Enter a picture"
								type="text"
							/>

							<div className="flex gap-2">
								<Button color="primary" type="submit">
									Edit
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