"use client";

import React from "react";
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
  Checkbox,
  Input,
  Button,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  DropdownItem,
  Form,
  Select,
  SelectItem,
  Pagination,
  Selection,
  ChipProps,
  SortDescriptor,
  useDisclosure,
} from "@heroui/react";
import { UserType, RoleType } from "@/types/index";
import { AddUserModal } from "./addUserModal";
import { EditUserModal } from "./editUserModal";
import { addUser, updateUser, deleteUser } from "@/services/userServices";



interface Column {
  name: string;
  uid: string;
  sortable?: boolean;
}
interface FullTableProps {
  elementUsers: UserType[];
  elementRoles: RoleType[];
  columns: Column[];
  invisibleColumns?: string[];
  setUsers: React.Dispatch<React.SetStateAction<UserType[]>>;
}

export function capitalize(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "";
}


export const UserTable: React.FC<FullTableProps> = ({ elementUsers, elementRoles, columns, invisibleColumns, setUsers }) => {
  const [filterValue, setFilterValue] = React.useState("");
  const [selectedKeys, setSelectedKeys] = React.useState<Selection>(new Set([]));
  const [visibleColumns, setVisibleColumns] = React.useState<Selection>(new Set(invisibleColumns));
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const [page, setPage] = React.useState(1);
  const { isOpen: isAddModalOpen, onOpen: onOpenAddModal, onClose: onCloseAddModal } = useDisclosure();
  const { isOpen: isEditModalOpen, onOpen: onOpenEditModal, onClose: onCloseEditModal, } = useDisclosure();
  const [selectedElement, setSelectedElement] = React.useState<UserType | null>(null);
  const [roleValue, setRoleValue] = React.useState("");
  const [sortDescriptor, setSortDescriptor] = React.useState<SortDescriptor>({
    column: "age",
    direction: "ascending",
  });
  const pages = Math.ceil(elementUsers.length / rowsPerPage);
  const hasSearchFilter = Boolean(filterValue);
  const headerColumns = React.useMemo(() => {
    if (visibleColumns === "all") return columns;

    return columns.filter((column) =>
      Array.from(visibleColumns).includes(column.uid)
    );
  }, [visibleColumns]);
  const filteredItems = React.useMemo(() => {
    let filteredElements = [...elementUsers];

    if (hasSearchFilter) {
      filteredElements = filteredElements.filter((element) =>
        element.lastName.toLowerCase().includes(filterValue.toLowerCase())
      );
    }

    return filteredElements;
  }, [elementUsers, filterValue]);

  const items = React.useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;

    return filteredItems.slice(start, end);
  }, [page, filteredItems, rowsPerPage]);

  const sortedItems = React.useMemo(() => {
    return [...items].sort((a: UserType, b: UserType) => {
      const first = a[sortDescriptor.column as keyof UserType] as number;
      const second = b[sortDescriptor.column as keyof UserType] as number;
      const cmp = first < second ? -1 : first > second ? 1 : 0;

      return sortDescriptor.direction === "descending" ? -cmp : cmp;
    });
  }, [sortDescriptor, items]);

  const handleCreate = async (data: object) => {
    const userResponse = await addUser(data);
    onCloseAddModal()
    setUsers(prevUsers => {
      const newUser = prevUsers.filter(user => user.id !== userResponse.id);
      newUser.push(userResponse);
      return newUser
    });
  };

  const handleUpdate = async (userId: number, data: object) => {
    const userResponse = await updateUser(userId, data);
    onCloseEditModal()
    setUsers(prevUsers => {
      const newUser = prevUsers.filter(user => user.id !== userId);
      newUser.push(userResponse);
      return newUser
    });
  };

  const handleDelete = async (userId: number) => {
    await deleteUser(userId);
    setUsers((prevUsers) => prevUsers.filter(user => user.id !== userId));
  };


  const renderCell = React.useCallback(
    (element: UserType, columnKey: React.Key) => {
      const cellValue = element[columnKey as keyof UserType];
      switch (columnKey) {
        case "name":
          if (element && element.firstName && element.lastName) {
            return (
              <div className="flex flex-col">
                <p className="text-bold text-small capitalize">
                  {element.lastName} {element.firstName}
                </p>
              </div>
            );
          }
          return null;
        case "email":
          if (element && element.email) {
            return (
              <div className="flex flex-col">
                <p className="text-bold text-small capitalize">
                  {element.email}
                </p>
              </div>
            );
          }
          return null;

        case "role":
          if (element && element.role && element.role.libelle) {
            return (
              <div className="flex flex-col">
                <p className="text-bold text-small capitalize">
                  {element.role.libelle}
                </p>
              </div>
            );
          }
          return null;

        case "phoneNumber":
          if (element && element.adress) {
            return (
              <div className="flex flex-col">
                <p className="text-bold text-small capitalize">
                  {element.phoneNumber}
                </p>
              </div>
            );
          }
          return null;

        case "adress":
          if (element && element.adress) {
            return (
              <div className="flex flex-col">
                <p className="text-bold text-small capitalize">
                  {element.adress}
                </p>
              </div>
            );
          }
          return null;

        case "city":
          if (element && element.adress) {
            return (
              <div className="flex flex-col">
                <p className="text-bold text-small capitalize">
                  {element.city}
                </p>
              </div>
            );
          }
          return null;

        case "country":
          if (element && element.adress) {
            return (
              <div className="flex flex-col">
                <p className="text-bold text-small capitalize">
                  {element.country}
                </p>
              </div>
            );
          }
          return null;

        case "zipcode":
          if (element && element.adress) {
            return (
              <div className="flex flex-col">
                <p className="text-bold text-small capitalize">
                  {element.zipcode}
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
              Add New
            </Button>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-default-400 text-small">
            Total : {elementUsers.length}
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
    elementUsers.length,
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
      <div className="overflow-x-scroll overflow-hidden">
        <Table
          isCompact
          removeWrapper
          bottomContent={bottomContent}
          bottomContentPlacement="outside"
          checkboxesProps={{
            classNames: {
              wrapper:
                "after:bg-foreground after:text-background text-background",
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
          <TableBody emptyContent={"No User Found"} items={sortedItems}>
            {(item: UserType) => (
              <TableRow key={item.id}>
                {(columnKey: React.Key) => (
                  <TableCell>{renderCell(item, columnKey)}</TableCell>
                )}
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* MODAL */}
      <AddUserModal
        isOpen={isAddModalOpen}
        onClose={onCloseAddModal}
        selectedElement={selectedElement}
        setSelectedElement={setSelectedElement}
        elementRoles={elementRoles}
        handleCreate={handleCreate}
        roleValue={roleValue}
        setRoleValue={setRoleValue}

      />
      <EditUserModal
        isOpen={isEditModalOpen}
        onClose={onCloseEditModal}
        selectedElement={selectedElement}
        setSelectedElement={setSelectedElement}
        elementRoles={elementRoles}
        handleUpdate={handleUpdate}
        roleValue={roleValue}
        setRoleValue={setRoleValue}
      />
    </>
  );
};