'use client';

import { useGetAgreementById } from '@/services/api/agreementApi';
import { useParams } from 'next/navigation';
import { format } from 'date-fns';
import { LoaderCircle, Printer } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useRef } from 'react';
import html2pdf from 'html2pdf.js';
import { cn } from '@/lib/utils';

const ViewAgreementPage = () => {
    const { agreementId } = useParams<{ agreementId: string }>();
    const { data: agreementData, isLoading } = useGetAgreementById(agreementId);
    const contentRef = useRef<HTMLDivElement>(null);

    if (isLoading) {
        return <div className="flex items-center justify-center w-full h-[80vh]">
    <LoaderCircle className="h-20 w-20 animate-spin text-muted-foreground" />
  </div>;
    }

    const agreement = agreementData?.agreement;

    const printAgreement = async () => {
        if (!contentRef.current) return;

        const element = contentRef.current;
        const opt = {
            margin: 1,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        try {
            await html2pdf().set(opt).from(element).output('datauristring').then((pdfAsString: string) => {
                const printWindow = window.open('', '_blank');
                if (printWindow) {
                    printWindow.document.write(`
                        <html>
                            <head>
                                <title>Print Agreement</title>
                                <style>
                                    body { margin: 0; }
                                    iframe { width: 100%; height: 100vh; border: none; }
                                </style>
                            </head>
                            <body>
                                <iframe src="${pdfAsString}"></iframe>
                            </body>
                        </html>
                    `);
                    printWindow.document.close();
                    printWindow.focus();
                    setTimeout(() => {
                        printWindow.print();
                        printWindow.close();
                    }, 1000);
                }
            });
        } catch (error) {
            console.error('Error generating PDF:', error);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-12 font-poppins px-4">
            <Card className='relative'>
                <span className={cn('absolute top-4 right-4 capitalize',
                    agreement?.status === 'verified' ? 'bg-green-500 text-white' :
                    agreement?.status === 'pending' ? 'bg-yellow-500 text-white' :
                    agreement?.status === 'rejected' ? 'bg-red-500 text-white' : 'bg-gray-500 text-white',
                    'px-3 py-1 rounded-full font-medium'
                )}>
                    {agreement?.status}
                </span>
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl">Land Rental Agreement</CardTitle>
                    <CardDescription>
                        View the complete land rental agreement details
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8" ref={contentRef}>
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Parties</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-medium mb-2">Landlord Details</h3>
                                    <p><span className="font-medium">Name:</span> {agreement?.landlordName}</p>
                                    <p><span className="font-medium">Address:</span> {agreement?.landlordAddress}</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-medium mb-2">Tenant Details</h3>
                                    <p><span className="font-medium">Name:</span> {agreement?.tenantName}</p>
                                    <p><span className="font-medium">Address:</span> {agreement?.tenantAddress}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Property Details</h2>
                        <div>
                            <p><span className="font-medium">Address:</span> {agreement?.propertyAddress}</p>
                            <p><span className="font-medium">Description:</span> {agreement?.propertyDescription}</p>
                        </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Lease Terms</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <p><span className="font-medium">Start Date:</span> {format(new Date(agreement?.leaseStartDate), "PPP")}</p>
                                <p><span className="font-medium">End Date:</span> {format(new Date(agreement?.leaseEndDate), "PPP")}</p>
                            </div>
                            <div>
                                <p><span className="font-medium">Monthly Rent:</span> NPR. {agreement?.monthlyRent}</p>
                                <p><span className="font-medium">Security Deposit:</span> NPR. {agreement?.securityDeposit}</p>
                            </div>
                        </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Signatures</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <h3 className="font-medium mb-2">Landlord Signature</h3>
                                <div className="border rounded p-2 bg-white flex justify-center">
                                    <img
                                        src={agreement?.landlordSignature}
                                        alt="Landlord Signature"
                                        className="max-h-[100px]"
                                    />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-medium mb-2">Tenant Signature</h3>
                                <div className="border rounded p-2 bg-white flex justify-center">
                                    <img
                                        src={agreement?.tenantSignature}
                                        alt="Tenant Signature"
                                        className="max-h-[100px]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* <div className="flex justify-center mt-6">
                        <Button 
                            variant="outline" 
                            className="gap-2"
                            onClick={printAgreement}
                        >
                            <Printer className="h-4 w-4" />
                            Print Agreement
                        </Button>
                    </div> */}
                </CardContent>
            </Card>
        </div>
    );
}

export default ViewAgreementPage;