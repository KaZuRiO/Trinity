'use client';

import React, { useEffect, useState } from "react";
import { UserTable } from "@/components/tableUser";
import { UserType, RoleType } from "@/types";
import { getAllUsers } from "@/services/userServices";
import { getAllRoles } from "@/services/roleServices";


const columns = [
  { name: "ID", uid: "id", sortable: true },
  { name: "NAME", uid: "name", sortable: true },
  { name: "ROLE", uid: "role", sortable: true },
  { name: "EMAIL", uid: "email", sortable: true },
  { name: "PHONENUMBER", uid: "phoneNumber" },
  { name: "ADRESS", uid: "adress" },
  { name: "COUNTRY", uid: "country" },
  { name: "CITY", uid: "city" },
  { name: "ZIPCODE", uid: "zipcode" },
  { name: "ACTIONS", uid: "actions"},
];

const invisibleColumns = [
  "id", 
  "name", 
  "email",
  "role",
  "actions"
];

export default function UserPage() {
  const [users, setUsers] = useState<UserType[]>([]);
  const [roles, setRoles] = useState<RoleType[]>([]);

  useEffect(() => {
    async function fetchData() {
      const [resultUsers, resultRoles] = await Promise.all([getAllUsers(), getAllRoles()]);
      setUsers(resultUsers);
      setRoles(resultRoles);
    }
    fetchData();
  }, []);

  return (
    <div>
      <UserTable elementUsers={users} elementRoles={roles} invisibleColumns={invisibleColumns} columns={columns} setUsers={setUsers}/>
    </div>
  );
}
