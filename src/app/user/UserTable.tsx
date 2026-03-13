"use client"

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,getSortedRowModel
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Button } from "@/components/ui/button"
import { User } from "@/validation/userSchema"

type Props = {
  data: User[]
  onDelete: (index: number) => void
}

export default function UserTable({ data, onDelete }: Props) {

  const columns: ColumnDef<User>[] = [
    {
      accessorKey: "name",
      header: "Name",
    },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      header: "Action",
      cell: ({ row }) => (
        <Button
          variant="destructive"
          onClick={() => onDelete(row.index)}
        >
          Delete
        </Button>
      ),
    },
  ]

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    // getSortedRowModel:getSortedRowModel()
  })

  return (
    <Table className="border border-gray-300">
      <TableHeader className="text-xl">
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <TableHead key={header.id}>
                {flexRender(
                  header.column.columnDef.header,
                  header.getContext()
                )}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>

      <TableBody>
        {table.getRowModel().rows.map((row) => (
          <TableRow key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <TableCell key={cell.id}>
                {/* {flexRender(
                  cell.column.columnDef.cell ??
                    cell.column.columnDef.accessorKey,
                  cell.getContext()
                )} */}
                {flexRender(
  cell.column.columnDef.cell,
  cell.getContext()
)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}