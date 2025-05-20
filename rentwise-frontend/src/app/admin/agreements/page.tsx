"use client";

// Import hooks to fetch and update agreement data
import {
  useGetAllAgreements,
  useUpdateAgreementStatus,
} from "@/services/api/agreementApi";

import React, { useState } from "react";

// Import table components
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Import dialog components for modal popup
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { format } from "date-fns";

// Card and UI components
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";

const AgreementPage = () => {
  // Fetch all agreements
  const { data: agreementList, isLoading } = useGetAllAgreements();

  // Mutation hook to update agreement status
  const { mutate: updateAgreementStatus } = useUpdateAgreementStatus();

  // State to track selected agreement for viewing
  const [selectedAgreement, setSelectedAgreement] = useState<any>(null);

  // Controls dialog (modal) visibility
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Query client to refresh agreement list on mutation
  const queryClient = useQueryClient();
  const agreements = agreementList?.agreements;

  // Function to update agreement status
  const handleStatusUpdate = (
    agreementId: string,
    status: "verified" | "rejected"
  ) => {
    updateAgreementStatus(
      { id: agreementId, status },
      {
        onSuccess: () => {
          toast.success(
            `Agreement ${
              status === "verified" ? "verified" : "rejected"
            } successfully`
          );
          // Refetch agreements after update
          queryClient.invalidateQueries({
            queryKey: ["agreements"],
          });
          setIsDialogOpen(false);
        },
        onError: () => {
          toast.error(
            `Failed to ${
              status === "verified" ? "verify" : "reject"
            } the agreement`
          );
        },
      }
    );
  };

  // Show loading while fetching data
  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-6 space-y-6 font-poppins">
      {/* Page title */}
      <div className="flex justify-between items-center">
        <h1 className="font-poppins font-semibold text-4xl">Agreements</h1>
      </div>

      {/* Agreement list table */}
      <Table className="bg-white rounded-lg shadow-md overflow-hidden">
        <TableHeader className="bg-theme text-white hover:bg-theme">
          <TableRow>
            <TableHead className="text-white">Tenant</TableHead>
            <TableHead className="text-white">Landlord</TableHead>
            <TableHead className="text-white">Property</TableHead>
            <TableHead className="text-white">Start Date</TableHead>
            <TableHead className="text-white">Status</TableHead>
            <TableHead className="text-white">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* Render each agreement in table */}
          {agreements?.map((agreement: any) => (
            <TableRow key={agreement._id}>
              <TableCell>{agreement.tenantName}</TableCell>
              <TableCell>{agreement.landlordName}</TableCell>
              <TableCell>{agreement.propertyAddress}</TableCell>
              <TableCell>
                {format(new Date(agreement.leaseStartDate), "PPP")}
              </TableCell>
              <TableCell>
                {/* Status badge with color */}
                <span
                  className={cn(
                    "capitalize px-3 py-1 rounded-full text-sm",
                    agreement.status === "verified"
                      ? "bg-green-500 text-white"
                      : agreement.status === "pending"
                      ? "bg-yellow-500 text-white"
                      : agreement.status === "rejected"
                      ? "bg-red-500 text-white"
                      : "bg-gray-500 text-white"
                  )}
                >
                  {agreement.status}
                </span>
              </TableCell>
              <TableCell>
                {/* View button that open dialog */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedAgreement(agreement);
                    setIsDialogOpen(true);
                  }}
                >
                  View
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Dialog to show detailed agreement info */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-[800px] min-w-[800px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Agreement Details</DialogTitle>
          </DialogHeader>

          {selectedAgreement && (
            <Card className="relative">
              {/* Status badge in top-right */}
              <span
                className={cn(
                  "absolute top-4 right-4 capitalize",
                  selectedAgreement.status === "verified"
                    ? "bg-green-500 text-white"
                    : selectedAgreement.status === "pending"
                    ? "bg-yellow-500 text-white"
                    : selectedAgreement.status === "rejected"
                    ? "bg-red-500 text-white"
                    : "bg-gray-500 text-white",
                  "px-3 py-1 rounded-full font-medium"
                )}
              >
                {selectedAgreement.status}
              </span>

              <CardHeader>
                <CardTitle className="text-3xl">
                  Land Rental Agreement
                </CardTitle>
                <CardDescription>
                  View the complete land rental agreement details
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-8">
                {/* Parties involved section */}
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">Parties</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Landlord info */}
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium mb-2">Landlord Details</h3>
                        <p>
                          <span className="font-medium">Name:</span>{" "}
                          {selectedAgreement.landlordName}
                        </p>
                        <p>
                          <span className="font-medium">Address:</span>{" "}
                          {selectedAgreement.landlordAddress}
                        </p>
                      </div>
                    </div>

                    {/* Tenant info */}
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium mb-2">Tenant Details</h3>
                        <p>
                          <span className="font-medium">Name:</span>{" "}
                          {selectedAgreement.tenantName}
                        </p>
                        <p>
                          <span className="font-medium">Address:</span>{" "}
                          {selectedAgreement.tenantAddress}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Property details */}
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">Property Details</h2>
                  <div>
                    <p>
                      <span className="font-medium">Address:</span>{" "}
                      {selectedAgreement.propertyAddress}
                    </p>
                    <p>
                      <span className="font-medium">Description:</span>{" "}
                      {selectedAgreement.propertyDescription}
                    </p>
                  </div>
                </div>

                <Separator />

                {/* Lease terms */}
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">Lease Terms</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p>
                        <span className="font-medium">Start Date:</span>{" "}
                        {format(
                          new Date(selectedAgreement.leaseStartDate),
                          "PPP"
                        )}
                      </p>
                      <p>
                        <span className="font-medium">End Date:</span>{" "}
                        {format(
                          new Date(selectedAgreement.leaseEndDate),
                          "PPP"
                        )}
                      </p>
                    </div>
                    <div>
                      <p>
                        <span className="font-medium">Monthly Rent:</span> NPR.
                        {selectedAgreement.monthlyRent}
                      </p>
                      <p>
                        <span className="font-medium">Security Deposit:</span>{" "}
                        NPR.
                        {selectedAgreement.securityDeposit}
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Signatures */}
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">Signatures</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-medium mb-2">Landlord Signature</h3>
                      <div className="border rounded p-2 bg-white flex justify-center">
                        <img
                          src={selectedAgreement.landlordSignature}
                          alt="Landlord Signature"
                          className="max-h-[100px]"
                        />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-medium mb-2">Tenant Signature</h3>
                      <div className="border rounded p-2 bg-white flex justify-center">
                        <img
                          src={selectedAgreement.tenantSignature}
                          alt="Tenant Signature"
                          className="max-h-[100px]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action buttons shown only if pending */}
                {selectedAgreement.status === "pending" && (
                  <div className="flex justify-end gap-4 mt-6">
                    <Button
                      variant="destructive"
                      onClick={() =>
                        handleStatusUpdate(selectedAgreement._id, "rejected")
                      }
                    >
                      Reject Agreement
                    </Button>
                    <Button
                      onClick={() =>
                        handleStatusUpdate(selectedAgreement._id, "verified")
                      }
                    >
                      Verify Agreement
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AgreementPage;
