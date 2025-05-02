"use client"

import { useGetAllUsers, useUpdateUser } from '@/services/api/userApi'
import React, { useState } from 'react'
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import toast from 'react-hot-toast'
import { useQueryClient } from '@tanstack/react-query'

const UsersPage = () => {

  const queryClient = useQueryClient();

  const { data: usersList, isLoading } = useGetAllUsers();
  const { mutate: updateUser, isPending } = useUpdateUser();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const filteredUsers = usersList?.data?.filter((user: any) =>
    user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.phone.includes(searchQuery)
  );

  const handleUpdateVerification = async (user: any, isVerified: boolean) => {
    updateUser({
      ...user,
      isVerified
    },{
      onSuccess: () => {
        toast.success("User Updated Successfully");
        queryClient.invalidateQueries({
          queryKey: ["all-users"],
        })
      },
      onError: () => {
        toast.error("Error Updating User")
      }
    })
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-6 space-y-6 font-poppins">
      <div className="flex justify-between items-center">
        <h1 className='font-poppins font-semibold text-4xl'>Users</h1>
        <Input
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-sm bg-white"
        />
      </div>

      <div className="rounded-md border">
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-md overflow-hidden">
            <thead className='bg-theme rounded-t-md text-white'>
              <tr className="border-b">
                <th className="h-12 px-4 text-left align-middle font-medium">Username</th>
                <th className="h-12 px-4 text-left align-middle font-medium">Email</th>
                <th className="h-12 px-4 text-left align-middle font-medium">Phone</th>
                <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                <th className="h-12 px-4 text-left align-middle font-medium">Created At</th>
                <th className="h-12 px-4 text-left align-middle font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers?.map((user: any) => (
                <tr key={user._id} className="border-b">
                  <td className="p-4">{user.username}</td>
                  <td className="p-4">{user.email}</td>
                  <td className="p-4">{user.phone}</td>
                  <td className="p-4">
                    <Badge variant={user.isVerified ? "default" : "destructive"}>
                      {user.isVerified ? "Verified" : "Unverified"}
                    </Badge>
                  </td>
                  <td className="p-4">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          onClick={() => setSelectedUser(user)}
                        >
                          Update Status
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Update User Verification</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <p>Username: {selectedUser?.username}</p>
                            <p>Email: {selectedUser?.email}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button
                              variant={selectedUser?.isVerified ? "default" : "outline"}
                              onClick={() => handleUpdateVerification(selectedUser, true)}
                            >
                              Verify
                            </Button>
                            <Button
                              variant={!selectedUser?.isVerified ? "destructive" : "outline"}
                              onClick={() => handleUpdateVerification(selectedUser, false)}
                            >
                              Unverify
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default UsersPage