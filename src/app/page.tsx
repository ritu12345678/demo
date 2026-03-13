"use client"

import { useState } from "react"
import UserForm from "./user/UserForm"
import UserTable from "./user/UserTable"
import { User } from "@/validation/userSchema"

export default function Page() {

  const [users, setUsers] = useState<User[]>([])

  const addUser = (data: User) => {
    setUsers((prev) => [...prev, data])
  }

  const deleteUser = (index: number) => {
    setUsers((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="p-30 space-y-6 bg-amber-100 h-screen">

      <UserForm onSubmit={addUser} />

      <UserTable data={users} onDelete={deleteUser} />

    </div>
  )
}