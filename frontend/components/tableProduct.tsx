"use client";

import React, {useState} from "react";
import {
  PlusIcon,
  VerticalDotsIcon,
  SearchIcon,
  ChevronDownIcon,
} from "./icons/icons";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Image,
  Input,
  Button,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  DropdownItem,
  Form,
  Select,
  SelectItem,
  Avatar,
  Pagination,
  Selection,
  ChipProps,
  SortDescriptor,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@heroui/react";
import { BrandType, CategoryType, ProductType } from "@/types/index"
import { addApiProduct, deleteProduct, updateProduct } from "@/services/productServices";
import { redirect } from "next/dist/server/api-utils";
import { useEffect } from "react";
import { AddProductModal } from "@/components/addProductModal";
import { EditProductModal } from "@/components/editProductModal";
import { ViewProductModal } from "@/components/viewProductModal";


interface Column {
  name: string;
  uid: string;
  sortable?: boolean;
}
interface FullTableProps {
  elementProducts: ProductType[];
  elementCategories: CategoryType[];
  elementBrands: BrandType[];
  columns: Column[];
  invisibleColumns?: string[];
  setProduct: React.Dispatch<React.SetStateAction<ProductType[]>>;
}
export function capitalize(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "";
}

export const FullTable: React.FC<FullTableProps> = ({
  elementProducts,
  elementCategories,
  elementBrands,
  columns,
  invisibleColumns,
  setProduct,
}) => {
  const [filterValue, setFilterValue] = React.useState("");
  const [selectedKeys, setSelectedKeys] = React.useState<Selection>(new Set([]));
  const [visibleColumns, setVisibleColumns] = React.useState<Selection>(new Set(invisibleColumns));
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const [page, setPage] = React.useState(1);
  const [responseMessage, setResponseMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let data = Object.fromEntries(new FormData(e.currentTarget));
    const response = await addApiProduct(data.name as string);
    if (response !== undefined) {
      setResponseMessage("Product added successfully!");
    } else {
      setResponseMessage("Product not found!");
    }
  };
  const {
    isOpen: isAddModalOpen,
    onOpen: onOpenAddModal,
    onClose: onCloseAddModal,
  } = useDisclosure();
  const {
    isOpen: isAddAutomaticModalOpen,
    onOpen: onOpenAddAutomaticModal,
    onClose: onCloseAddAutomaticModal,
  } = useDisclosure();
  const {
    isOpen: isDetailModalOpen,
    onOpen: onOpenDetailModal,
    onClose: onCloseDetailModal,
  } = useDisclosure();
  const {
    isOpen: isEditModalOpen,
    onOpen: onOpenEditModal,
    onClose: onCloseEditModal,
  } = useDisclosure();
  const [selectedElement, setSelectedElement] =
    React.useState<ProductType | null>(null);
  const [categoryValue, setCategoryValue] = React.useState("");
  const [brandValue, setBrandValue] = React.useState("");
  const [sortDescriptor, setSortDescriptor] = React.useState<SortDescriptor>({
    column: "age",
    direction: "ascending",
  });
  const pages = Math.ceil(elementProducts.length / rowsPerPage);
  const hasSearchFilter = Boolean(filterValue);
  const headerColumns = React.useMemo(() => {
    if (visibleColumns === "all") return columns;

    return columns.filter((column) =>
      Array.from(visibleColumns).includes(column.uid)
    );
  }, [visibleColumns]);
  const filteredItems = React.useMemo(() => {
    let filteredElements = [...elementProducts];

    if (hasSearchFilter) {
      filteredElements = filteredElements.filter((element) =>
        element.name.toLowerCase().includes(filterValue.toLowerCase())
      );
    }

    return filteredElements;
  }, [elementProducts, filterValue]);
  const items = React.useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;

    return filteredItems.slice(start, end);
  }, [page, filteredItems, rowsPerPage]);
  const sortedItems = React.useMemo(() => {
    return [...items].sort((a: ProductType, b: ProductType) => {
      const first = a[sortDescriptor.column as keyof ProductType] as number;
      const second = b[sortDescriptor.column as keyof ProductType] as number;
      const cmp = first < second ? -1 : first > second ? 1 : 0;

      return sortDescriptor.direction === "descending" ? -cmp : cmp;
    });
  }, [sortDescriptor, items]);

  const handleUpdate = async (productId: number, data: object) => {
    const productResponse = await updateProduct(productId, data);
    onCloseEditModal()
    setProduct(prevProducts => {
      const newProduct = prevProducts.filter(product => product.id !== productId);
      newProduct.push(productResponse);
      return newProduct;
    });
  };
  const handleDelete = async (productId: number) => {
    await deleteProduct(productId);
    setProduct((prevProducts) =>
      prevProducts.filter((product) => product.id !== productId)
    );
  };

  const renderCell = React.useCallback(
    (element: ProductType, columnKey: React.Key) => {
      const cellValue = element[columnKey as keyof ProductType];
      switch (columnKey) {
        case "picture":
          if (element && element.picture) {
            return <Avatar size="lg" src={element.picture}></Avatar>;
          }
          return null;

        case "name":
          if (element && element.name) {
            return (
              <div className="flex flex-col">
                <p className="text-bold text-small capitalize">
                  {element.name}
                </p>
              </div>
            );
          }
          return null;

        case "price":
          if (element && element.price) {
            return (
              <div className="flex flex-col">
                <p className="text-bold text-small capitalize">{Number(element.price.toString())/100}</p>
              </div>
            );
          }
          return 0;

        case "quantityInStock":
          if (element && element.quantityInStock) {
            return (
              <div className="flex flex-col">
                <p className="text-bold text-small capitalize">
                  {element.quantityInStock}
                </p>
              </div>
            );
          }
          return null;

        case "brand":
          if (element && element.quantityInStock) {
            return (
              <div className="flex flex-col">
                <p className="text-bold text-small capitalize">
                  {element.brand.libelle}
                </p>
              </div>
            );
          }
          return null;

        case "category":
          if (element && element.category.libelle) {
            return (
              <div className="flex flex-col">
                <p className="text-bold text-small capitalize">
                  {element.category.libelle}
                </p>
              </div>
            );
          }
          return null;

        case "barcode":
          if (element && element.barcode) {
            return (
              <div className="flex flex-col">
                <p className="text-bold text-small capitalize">
                  {element.barcode}
                </p>
              </div>
            );
          }
          return null;

        case "actions":
          return (
            <div className="relative flex items-center gap-2 ">
              <Dropdown className="bg-background border-1 border-default-200">
                <DropdownTrigger>
                  <Button isIconOnly radius="full" size="sm" variant="light">
                    <VerticalDotsIcon className="text-default-400" />
                  </Button>
                </DropdownTrigger>
                <DropdownMenu>
                  <DropdownItem key="view"
                    onPress={() => {
                      onOpenDetailModal();
                      setSelectedElement(element);
                    }}
                  >
                    View
                  </DropdownItem>
                  <DropdownItem 
                  key="edit"
                    onPress={() => {
                      onOpenEditModal();
                      setSelectedElement(element);
                    }}
                  >
                    Edit
                  </DropdownItem>
                  <DropdownItem key="delete" color="danger" onPress={() => handleDelete(element.id)}>Delete</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          );
        default:
          return typeof cellValue === "string" || typeof cellValue === "number"
            ? cellValue
            : null;
      }
    },
    []
  );

  const onRowsPerPageChange = React.useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setRowsPerPage(Number(e.target.value));
      setPage(1);
    },
    []
  );

  const onSearchChange = React.useCallback((value?: string) => {
    if (value) {
      setFilterValue(value);
      setPage(1);
    } else {
      setFilterValue("");
    }
  }, []);

  const topContent = React.useMemo(() => {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between gap-3 items-end">
          <Input
            isClearable
            classNames={{
              base: "w-full sm:max-w-[44%]",
              inputWrapper: "border-1",
            }}
            placeholder="Search by name..."
            size="sm"
            startContent={<SearchIcon className="text-default-300" />}
            value={filterValue}
            variant="bordered"
            onClear={() => setFilterValue("")}
            onValueChange={onSearchChange}
          />
          <div className="flex gap-3">
            <Dropdown>
              <DropdownTrigger className="hidden sm:flex">
                <Button
                  endContent={<ChevronDownIcon className="text-small" />}
                  size="sm"
                  variant="flat"
                >
                  Columns
                </Button>
              </DropdownTrigger>
              <DropdownMenu
                disallowEmptySelection
                aria-label="Table Columns"
                closeOnSelect={false}
                selectedKeys={visibleColumns}
                selectionMode="multiple"
                onSelectionChange={setVisibleColumns}
              >
                {columns.map((column) => (
                  <DropdownItem key={column.uid} className="capitalize">
                    {capitalize(column.name)}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
            <Button
              className="bg-foreground text-background"
              endContent={<PlusIcon />}
              size="sm"
              onPress={onOpenAddModal}
            >
              Add Manual
            </Button>
            <Button
              className="bg-foreground text-background"
              endContent={<PlusIcon />}
              size="sm"
              onPress={onOpenAddAutomaticModal}
            >
              Add Automatic
            </Button>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-default-400 text-small">
            Total : {elementProducts.length}
          </span>
          <label className="flex items-center text-default-400 text-small">
            Rows per page:
            <select
              className="bg-transparent outline-none text-default-400 text-small"
              onChange={onRowsPerPageChange}
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="15">15</option>
            </select>
          </label>
        </div>
      </div>
    );
  }, [
    filterValue,
    visibleColumns,
    onSearchChange,
    onRowsPerPageChange,
    elementProducts.length,
    hasSearchFilter,
  ]);

  const bottomContent = React.useMemo(() => {
    return (
      <div className="py-2 px-2 flex justify-between items-center">
        <Pagination
          showControls
          classNames={{
            cursor: "bg-foreground text-background",
          }}
          color="default"
          isDisabled={hasSearchFilter}
          page={page}
          total={pages}
          variant="light"
          onChange={setPage}
        />
        <span className="text-small text-default-400">
          {selectedKeys === "all"
            ? "All items selected"
            : `${selectedKeys.size} of ${items.length} selected`}
        </span>
      </div>
    );
  }, [selectedKeys, items.length, page, pages, hasSearchFilter]);

  const classNames = React.useMemo(
    () => ({
      wrapper: ["max-h-[382px]", "full"],
      th: ["bg-transparent", "text-default-500", "border-b", "border-divider"],
      td: [
        // changing the rows border radius
        // first
        "group-data-[first=true]/tr:first:before:rounded-none",
        "group-data-[first=true]/tr:last:before:rounded-none",
        // middle
        "group-data-[middle=true]/tr:before:rounded-none",
        // last
        "group-data-[last=true]/tr:first:before:rounded-none",
        "group-data-[last=true]/tr:last:before:rounded-none",
      ],
    }),
    []
  );

  return (
    <>
      <Table
        isCompact
        removeWrapper
        bottomContent={bottomContent}
        bottomContentPlacement="outside"
        checkboxesProps={{
          classNames: {
            wrapper:
              "after:bg-foreground after:text-background text-background overflow-x-auto",
          },
        }}
        classNames={classNames}
        selectedKeys={selectedKeys}
        selectionMode="multiple"
        sortDescriptor={sortDescriptor}
        topContent={topContent}
        topContentPlacement="outside"
        onSelectionChange={setSelectedKeys}
        onSortChange={setSortDescriptor}
      >
        <TableHeader columns={headerColumns}>
          {(column: Column) => (
            <TableColumn key={column.uid} allowsSorting={column.sortable}>
              {column.name}
            </TableColumn>
          )}
        </TableHeader>
        <TableBody emptyContent={"No Product Found"} items={sortedItems}>
          {(item: ProductType) => (
            <TableRow key={item.id}>
              {(columnKey: React.Key) => (
                <TableCell>{renderCell(item, columnKey)}</TableCell>
              )}
            </TableRow>
          )}
        </TableBody>
      </Table>

      {/* MODALS */}
      <div>
        {/* Click on the button Add New open this modal*/}
        <AddProductModal
          isOpen={isAddModalOpen}
          onClose={onCloseAddModal}
        />

        {/* Click on the button Details open this modal*/}
        <ViewProductModal
          isOpen={isDetailModalOpen}
          onClose={onCloseDetailModal}
          selectedElement={selectedElement}
          setSelectedElement={setSelectedElement}
        />

        {/* Click on the button Edit open this modal*/}
        <EditProductModal
          isOpen={isEditModalOpen}
          onClose={onCloseEditModal}
          selectedElement={selectedElement}
          setSelectedElement={setSelectedElement}
          categoryValue={categoryValue}
          setCategoryValue={setCategoryValue}
          brandValue={brandValue}
          setBrandValue={setBrandValue}
          handleUpdate={handleUpdate}
          elementCategories={elementCategories}
          elementBrands={elementBrands}
        />
         <Modal
          isOpen={isAddAutomaticModalOpen}
          size="xl"
          className="self-center"
          onClose={onCloseAddAutomaticModal}
        >


        <ModalContent>
            <ModalHeader className="flex flex-col gap-1 text-xl font-bold">
              Add an automatic element
            </ModalHeader>
            <ModalBody className="flex justify-center items-center">
              <Form
                className="w-full max-w-xs flex flex-col gap-4"
                validationBehavior="native"
                onSubmit={handleSubmit}
              >
                {responseMessage && (
                  <p className="text-sm text-red-500">{responseMessage}</p>
                )}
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

      </div>
    </>
  );
};
