import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Button } from "../ui/button";
import { Pencil } from "lucide-react";
import EditProfileForm from "./EditProfileForm";

const EditProfileDialog = () => {

  const [open, setOpen] = useState(false);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          className="ml-auto border-2 font-poppins rounded-full text-black/50 font-semibold gap-4 border-[#E4E4E7]"
          variant="outline"
        >
          <span className="hidden sm:block">Edit</span> 
          <Pencil />
        </Button>
      </DialogTrigger>
      <DialogContent className="font-poppins">
        <DialogHeader>
            <DialogTitle className="font-semibold">
                Edit Profile
            </DialogTitle>
        </DialogHeader>


        <EditProfileForm setOpen={setOpen} />
      </DialogContent>
    </Dialog>
  );
};

export default EditProfileDialog;
