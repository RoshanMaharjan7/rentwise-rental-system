import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { useDeleteProperty } from "@/services/api/propertyApi";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";

const DeleteDialog = ({ propertyId }: { propertyId: string }) => {
  const [open, setOpen] = useState(false);

  const queryClient = useQueryClient();

  const { mutate: deleteProperty, isPending } = useDeleteProperty();

  const handleDelete = () => {
    deleteProperty(propertyId, {
      onSuccess: () => {
        toast.success("Property deleted successfully");
        queryClient.invalidateQueries({
          queryKey: ["my-properties"],
        });
        setOpen(false);
      },
      onError: (error: any) => {
        toast.error(error?.response?.data?.message || "Something went wrong");
      },
    });
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild className="font-poppins">
        <Button className="bg-red-500 hover:bg-red-600 rounded-full text-white px-4 py-2">
          Delete
        </Button>
      </DialogTrigger>
      <DialogContent className="font-poppins">
        <DialogHeader>
          <DialogTitle className="font-semibold">Delete Property?</DialogTitle>
          <DialogDescription className="text-sm text-gray-500">
            Are you sure you want to delete your property? This action cannot be
            undone.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
          onClick={handleDelete}
            disabled={isPending}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded mr-2">
            Delete {isPending && <LoaderCircle className="animate-spin " />}
          </Button>
          <Button
            variant="ghost"
            onClick={() => setOpen(false)}
            className=" text-black px-4 py-2 rounded"
          >
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteDialog;
