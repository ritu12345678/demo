"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { userSchema,User } from "@/validation/userSchema"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

type Props = {
  onSubmit: (data: User) => void
}

export default function UserForm({ onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<User>({
    resolver: zodResolver(userSchema),
  })

  const submitHandler = (data: User) => {
    onSubmit(data)
    toast.success("User saved")
    reset()
  }

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="space-y-3"
    >
        <div>
      <Input placeholder="Name" {...register("name")} />
       {errors.name && (
          <p className="text-red-500 text-sm">
            {errors.name.message}
          </p>
        )}
        </div>
   <div>
      <Input placeholder="Email" {...register("email")} />
       {errors.email && (
          <p className="text-red-500 text-sm">
            {errors.email.message}
          </p>
        )}
        </div>

      <Button type="submit">Save</Button>
    </form>
  )
}