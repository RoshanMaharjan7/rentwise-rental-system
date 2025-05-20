"use client";

import { useState } from "react";
import { Calendar, Info, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useCreateBooking, useGetMyBookings } from "@/services/api/bookingApi";
import { toast } from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useUser } from "@/providers/UserProvider";
interface BookingFormData {
  visitDate: string;
  prefferedTime: string;
  information: string;
  prefferedContact: string[];
}

const bookingTimes = {
  morning: "9AM - 12PM",
  afternoon: "12PM - 5PM",
  evening: "5PM - 8PM",
};
// BookingCard component is used to display the booking card on the detail page
export function BookingCard({ property }: { property: any }) {
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false);

  const queryClient = useQueryClient();

  const { userData} =useUser();

  const { data: myBookings, isLoading: isLoadingMyBookings } =
    useGetMyBookings();

  // Check if the booking is already requested
  const isBookingAlreadyRequested = myBookings?.bookings?.find(
    (booking: any) => booking.property === property?._id
  );

  // API CALLS
  const { mutate: createBooking, isPending: isCreatingBooking } =
    useCreateBooking();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    watch,
  } = useForm<BookingFormData>({
    defaultValues: {
      visitDate: "",
      prefferedTime: "",
      information: "",
      prefferedContact: ["email"],
    },
  });

  // Submit booking request
  const onSubmit = (data: BookingFormData) => {
    if(!userData){
      toast.error("Login to book a visit")
      return;
    }
    
    const postData = {
      ...data,
      property: property?._id,
      landlord: property?.landlord?._id,
    };

    console.log("postData", postData);
    createBooking(postData, {
      onSuccess: (data) => {
        toast.success(
          "Booking request submitted successfully! The landlord will contact you soon."
        );
        // Invalidate the my-bookings query
        queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
        setIsBookingDialogOpen(false);
      },
      onError: (error: any) => {
        toast.error(error?.response?.data?.error || "Something went wrong");
      },
    });
  };

  return (
    <Card className="font-poppins">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">
          NPR. {property.price}
        </CardTitle>
        <CardDescription>per month</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span>Available Now</span>
        </div>
        <Separator />
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="flex items-center gap-2">
              Security Deposit
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger><Info size={20}/></TooltipTrigger>
                  <TooltipContent>
                    <p>Tenant must pay the amount before moving in.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </span>
            <span className="font-medium">NPR. {property.price}</span>
          </div>
        </div>
        {!isBookingAlreadyRequested ? (
          <Dialog
            open={isBookingDialogOpen}
            onOpenChange={setIsBookingDialogOpen}
          >
            <DialogTrigger asChild>
              <Button className="w-full">Schedule a Viewing</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] font-poppins">
              <DialogHeader>
                <DialogTitle>Schedule a Viewing</DialogTitle>
                <DialogDescription>
                  Fill out the form below to schedule a viewing of this
                  property.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="visitDate">Preferred Date</Label>
                    <Input
                      id="visitDate"
                      type="date"
                      {...register("visitDate", {
                        required: "Preferred date is required",
                      })}
                    />
                    {errors.visitDate && (
                      <p className="text-sm text-red-600">
                        {errors.visitDate.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="prefferedTime">Preferred Time</Label>
                    <Select
                      onValueChange={(value) =>
                        setValue("prefferedTime", value)
                      }
                    >
                      <SelectTrigger id="prefferedTime" className="w-full">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">
                          Morning (9AM - 12PM)
                        </SelectItem>
                        <SelectItem value="afternoon">
                          Afternoon (12PM - 5PM)
                        </SelectItem>
                        <SelectItem value="evening">
                          Evening (5PM - 8PM)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.prefferedTime && (
                      <p className="text-sm text-red-600">
                        {errors.prefferedTime.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="information">Additional Information</Label>
                  <Textarea
                    id="information"
                    {...register("information")}
                    placeholder="Any specific questions or requirements..."
                    className="min-h-[100px]"
                  />
                  {errors.information && (
                    <p className="text-sm text-red-600">
                      {errors.information.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Preferred Contact Method</Label>
                  <div className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="contact-email"
                        checked={watch("prefferedContact")?.includes("email")}
                        onCheckedChange={(checked) => {
                          const current = watch("prefferedContact") || [];
                          if (checked) {
                            setValue("prefferedContact", [...current, "email"]);
                          } else {
                            setValue(
                              "prefferedContact",
                              current.filter((item) => item !== "email")
                            );
                          }
                        }}
                      />
                      <Label htmlFor="contact-email">Email</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="contact-phone"
                        checked={watch("prefferedContact")?.includes("phone")}
                        onCheckedChange={(checked) => {
                          const current = watch("prefferedContact") || [];
                          if (checked) {
                            setValue("prefferedContact", [...current, "phone"]);
                          } else {
                            setValue(
                              "prefferedContact",
                              current.filter((item) => item !== "phone")
                            );
                          }
                        }}
                      />
                      <Label htmlFor="contact-phone">Phone</Label>
                    </div>
                  </div>
                  {errors.prefferedContact && (
                    <p className="text-sm text-red-600">
                      {errors.prefferedContact.message}
                    </p>
                  )}
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={isCreatingBooking}>
                    {isCreatingBooking ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Request"
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        ) : (
          <Button
            variant="outline"
            className="flex justify-center w-full border-theme text-theme items-center h-full"
          >
            Booking already requested{" "}
            <span className="text-text-theme font-semibold">
              (
              {
                bookingTimes[
                  isBookingAlreadyRequested?.prefferedTime as keyof typeof bookingTimes
                ]
              }
              )
            </span>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
