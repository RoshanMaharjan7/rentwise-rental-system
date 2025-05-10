"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { CalendarIcon, CheckCircle2, Download, LoaderCircle, Printer } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import { SignaturePad } from "@/components/agreement/signature-pad";
import { useParams, useRouter } from "next/navigation";
import { useGetAppointmentByID } from "@/services/api/bookingApi";
import { useCreateAgreemetn } from "@/services/api/agreementApi";
import toast from "react-hot-toast";

const formSchema = z.object({
  landlordName: z.string().min(2, { message: "Landlord name is required" }),
  landlordAddress: z
    .string()
    .min(5, { message: "Landlord address is required" }),
  tenantName: z.string().min(2, { message: "Tenant name is required" }),
  tenantAddress: z.string().min(5, { message: "Tenant address is required" }),
  propertyAddress: z
    .string()
    .min(5, { message: "Property address is required" }),
  propertyDescription: z
    .string()
    .min(10, { message: "Property description is required" }),
  leaseStartDate: z.date({ required_error: "Lease start date is required" }),
  leaseEndDate: z.date({ required_error: "Lease end date is required" }),
  monthlyRent: z.string().min(1, { message: "Monthly rent is required" }),
  securityDeposit: z
    .string()
    .min(1, { message: "Security deposit is required" }),
  landlordSignature: z
    .string()
    .min(10, { message: "Landlord signature is required" }),
  tenantSignature: z
    .string()
    .min(10, { message: "Tenant signature is required" }),
  agreeToTerms: z
    .boolean()
    .refine((val) => val === true, { message: "You must agree to the terms" }),
});

export default function AgreementPage() {
  const params = useParams();
  const router = useRouter();

  const { data: bookingData, isLoading } = useGetAppointmentByID(
    params?.bookingId as string
  );
  const { mutate: createAgreement, isPending } = useCreateAgreemetn();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      landlordName: "",
      landlordAddress: "",
      tenantName: "",
      tenantAddress: "",
      propertyAddress: "",
      propertyDescription: "",
      monthlyRent: "",
      securityDeposit: "",
      landlordSignature: "",
      tenantSignature: "",
      agreeToTerms: false,
    },
  });

  useEffect(() => {
    form.reset({
      landlordName: bookingData?.booking?.landlord.username,
      tenantName: bookingData?.booking?.tenant.username,
      propertyAddress: bookingData?.booking?.property?.location?.title,
      propertyDescription: bookingData?.booking?.property?.description,
      monthlyRent: bookingData?.booking?.property?.price?.toString(),
      securityDeposit:
        bookingData?.booking?.property?.securityDeposit?.toString(),
    });
  }, [bookingData]);

  if (isLoading) {
    return (
    <div className="flex items-center justify-center w-full h-[80vh]">
    <LoaderCircle className="h-20 w-20 animate-spin text-muted-foreground" />
  </div>
    );
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    if(isPending) return;
    setIsSubmitted(true);
    createAgreement(
      {
        ...values,
        leaseStartDate: format(values.leaseStartDate, "yyyy-MM-dd"),
        leaseEndDate: format(values.leaseEndDate, "yyyy-MM-dd"),
        propertyId: bookingData?.booking?.property?._id,
        bookingId: bookingData?.booking?._id,
      },
      {
        onSuccess: (data) => {
          toast.success("Agreement created successfully!");

          router.push("/agreement/view/" + data?.agreement?._id);
        },
        onError: (error) => {
          toast.error("Failed to create agreement. Please try again.");
          console.error(error);
        },
      }
    );
  }

  // if (isSubmitted) {
  //   return (
  //     <div className="max-w-4xl mx-auto font-poppins py-12 px-4">
  //       <Card>
  //         <CardHeader>
  //           <div className="flex items-center justify-center mb-6">
  //             <CheckCircle2 className="h-16 w-16 text-green-500" />
  //           </div>
  //           <CardTitle className="text-center text-2xl">
  //             Agreement Successfully Submitted
  //           </CardTitle>
  //           <CardDescription className="text-center text-lg">
  //             Your land rental agreement has been successfully submitted.
  //           </CardDescription>
  //         </CardHeader>
  //         <CardContent className="space-y-4 text-center">
  //           <p>
  //             A copy of this agreement has been sent to both parties via email.
  //           </p>
  //           <p>
  //             Reference Number:{" "}
  //             {Math.random().toString(36).substring(2, 10).toUpperCase()}
  //           </p>
  //           <div className="flex justify-center gap-4 mt-6">
  //             <Button variant="outline" className="gap-2">
  //               <Download className="h-4 w-4" />
  //               Download PDF
  //             </Button>
  //             <Button variant="outline" className="gap-2">
  //               <Printer className="h-4 w-4" />
  //               Print Agreement
  //             </Button>
  //           </div>
  //         </CardContent>
  //         <div className="grid grid-cols-2 gap-4 mt-6 px-6">
  //           <div className="flex flex-col items-center">
  //             <p className="text-sm font-medium mb-2">Landlord Signature</p>
  //             {form.getValues().landlordSignature && (
  //               <div className="border rounded p-2 bg-white">
  //                 <img
  //                   src={
  //                     form.getValues().landlordSignature || "/placeholder.svg"
  //                   }
  //                   alt="Landlord Signature"
  //                   className="max-h-[100px]"
  //                 />
  //               </div>
  //             )}
  //           </div>
  //           <div className="flex flex-col items-center">
  //             <p className="text-sm font-medium mb-2">Tenant Signature</p>
  //             {form.getValues().tenantSignature && (
  //               <div className="border rounded p-2 bg-white">
  //                 <img
  //                   src={form.getValues().tenantSignature || "/placeholder.svg"}
  //                   alt="Tenant Signature"
  //                   className="max-h-[100px]"
  //                 />
  //               </div>
  //             )}
  //           </div>
  //         </div>
  //         <CardFooter className="flex justify-center">
  //           <Button onClick={() => setIsSubmitted(false)}>
  //             Create Another Agreement
  //           </Button>
  //         </CardFooter>
  //       </Card>
  //     </div>
  //   );
  // }

  return (
    <div className="max-w-4xl mx-auto py-12 font-poppins px-4">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">Land Rental Agreement</CardTitle>
          <CardDescription>
            Complete all fields below to generate a legally binding land rental
            agreement
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Parties</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="landlordName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Landlord Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Full legal name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="landlordAddress"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Landlord Address</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Complete mailing address"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="tenantName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tenant Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Full legal name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="tenantAddress"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tenant Address</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Complete mailing address"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Property Details</h2>
                <FormField
                  control={form.control}
                  name="propertyAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Property Address</FormLabel>
                      <FormControl>
                        <Input
                          readOnly
                          placeholder="Complete property address"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="propertyDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Property Description</FormLabel>
                      <FormControl>
                        <Textarea
                          readOnly
                          placeholder="Detailed description of the land (size, boundaries, features, etc.)"
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Separator />

              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Lease Terms</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="leaseStartDate"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Lease Start Date</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "w-full pl-3 text-left font-normal",
                                  !field.value && "text-muted-foreground"
                                )}
                              >
                                {field.value ? (
                                  format(field.value, "PPP")
                                ) : (
                                  <span>Pick a date</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={field.onChange}
                              disabled={(date) => date < new Date()}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="leaseEndDate"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Lease End Date</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "w-full pl-3 text-left font-normal",
                                  !field.value && "text-muted-foreground"
                                )}
                              >
                                {field.value ? (
                                  format(field.value, "PPP")
                                ) : (
                                  <span>Pick a date</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={field.onChange}
                              disabled={(date) =>
                                date < new Date() ||
                                (form.getValues().leaseStartDate &&
                                  date < form.getValues().leaseStartDate)
                              }
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="monthlyRent"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Monthly Rent ($)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min="0"
                            placeholder="0.00"
                            readOnly
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="securityDeposit"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Security Deposit ($)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min="0"
                            placeholder="0.00"
                            readOnly
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Agreement Terms</h2>
                <div className="p-4 border rounded-md bg-muted/50">
                  <h3 className="font-medium mb-2">
                    Standard Terms and Conditions
                  </h3>
                  <div className="text-sm space-y-2 max-h-60 overflow-y-auto pr-2">
                    <p>
                      1. <strong>Use of Property:</strong> The Tenant shall use
                      the property solely for agricultural/farming purposes
                      unless otherwise specified and agreed upon in writing.
                    </p>
                    <p>
                      2. <strong>Rent Payment:</strong> Rent is due on the 1st
                      day of each month. A late fee of 5% will be charged for
                      payments received after the 5th day.
                    </p>
                    <p>
                      3. <strong>Property Maintenance:</strong> The Tenant is
                      responsible for maintaining the property in good
                      condition, including proper soil management and weed
                      control.
                    </p>
                    <p>
                      4. <strong>Improvements:</strong> Any permanent
                      improvements to the property require prior written consent
                      from the Landlord.
                    </p>
                    <p>
                      5. <strong>Subletting:</strong> The Tenant shall not
                      sublet any portion of the property without prior written
                      consent from the Landlord.
                    </p>
                    <p>
                      6. <strong>Insurance:</strong> The Tenant is required to
                      maintain liability insurance for the duration of the
                      lease.
                    </p>
                    <p>
                      7. <strong>Termination:</strong> Either party may
                      terminate this agreement with 60 days written notice.
                    </p>
                    <p>
                      8. <strong>Default:</strong> If the Tenant defaults on any
                      obligation under this agreement, the Landlord may
                      terminate the lease with 30 days notice.
                    </p>
                    <p>
                      9. <strong>Governing Law:</strong> This agreement shall be
                      governed by the laws of the state in which the property is
                      located.
                    </p>
                    <p>
                      10. <strong>Entire Agreement:</strong> This document
                      constitutes the entire agreement between the parties.
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Signatures</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="landlordSignature"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Landlord Signature</FormLabel>
                        <FormControl>
                          <SignaturePad
                            value={field.value}
                            onChange={field.onChange}
                            width={300}
                            height={150}
                          />
                        </FormControl>
                        <FormDescription>
                          Sign using your mouse or touch screen.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="tenantSignature"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tenant Signature</FormLabel>
                        <FormControl>
                          <SignaturePad
                            value={field.value}
                            onChange={field.onChange}
                            width={300}
                            height={150}
                          />
                        </FormControl>
                        <FormDescription>
                          Sign using your mouse or touch screen.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="agreeToTerms"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 mt-4">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          I agree to the terms and conditions of this land
                          rental agreement
                        </FormLabel>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-end">
                <Button type="submit" size="lg">
                  Submit Agreement
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
