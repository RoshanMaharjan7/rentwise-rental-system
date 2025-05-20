'use client';

import { useUser } from '@/providers/UserProvider';
import { useGetLandlordPayments, useGetTenantPayments } from '@/services/api/paymentApi';
import React from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';

interface Payment {
    _id: string;
    tenantId: string;
    landlordId: string;
    bookingId: string;
    propertyId: string;
    price: number;
    securityDeposit: number;
    paymentDate: string | null;
    paymentStatus: 'pending' | 'completed';
    createdAt: string;
    updatedAt: string;
}

const PaymentsPage = () => {
    const router = useRouter();
    const { userData } = useUser();
    const { data: tenantPayments, isLoading: isLoadingTenantPayments } = useGetTenantPayments(userData?._id as string);
    const { data: landlordPayments, isLoading: isLoadingLandlordPayments } = useGetLandlordPayments(userData?._id as string);

    const handlePay = (paymentId: string) => {
        router.push(`/payment/${paymentId}`);
    };

    const renderPaymentCard = (payment: Payment, isTenant: boolean) => (
        <div key={payment._id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Payment Details</h3>
                        <p className="text-sm text-gray-500">ID: {payment._id}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        payment.paymentStatus === 'pending' 
                            ? 'bg-yellow-100 text-yellow-800' 
                            : 'bg-green-100 text-green-800'
                    }`}>
                        {payment.paymentStatus.charAt(0).toUpperCase() + payment.paymentStatus.slice(1)}
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                        <div>
                            <p className="text-sm text-gray-500">Amount</p>
                            <p className="text-lg font-semibold text-gray-800">NPR. {payment.price}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Security Deposit</p>
                            <p className="text-lg font-semibold text-gray-800">NPR. {payment.securityDeposit}</p>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div>
                            <p className="text-sm text-gray-500">Created Date</p>
                            <p className="text-sm font-medium text-gray-800">
                                {format(new Date(payment.createdAt), 'PPP')}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Total Amount</p>
                            <p className="text-lg font-bold text-theme">
                                NPR. {payment.price + payment.securityDeposit}
                            </p>
                        </div>
                    </div>
                </div>

                {isTenant && payment.paymentStatus === 'pending' && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                        <button
                            onClick={() => handlePay(payment._id)}
                            className="w-full bg-theme text-white px-6 py-3 rounded-lg font-medium hover:bg-theme/90 cursor-pointer transition-colors duration-200 flex items-center justify-center space-x-2"
                        >
                            <span>Pay Now</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <section className="font-poppins flex-grow p-6 max-w-6xl mx-auto">
            <h1 className="font-semibold text-3xl mb-8 text-gray-800">Payments</h1>
            
            {/* Tenant Payments Section */}
            <div className="mb-12">
                <h2 className="text-2xl font-semibold mb-6 text-gray-800">Your Payments</h2>
                {isLoadingTenantPayments ? (
                    <div className="text-center py-8">
                        <p className="text-gray-500">Loading your payments...</p>
                    </div>
                ) : tenantPayments?.length === 0 ? (
                    <div className="text-center py-8 bg-gray-50 rounded-lg">
                        <p className="text-gray-500">No payments found</p>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {tenantPayments?.map((payment: Payment) => renderPaymentCard(payment, true))}
                    </div>
                )}
            </div>

            {/* Landlord Payments Section */}
            <div>
                <h2 className="text-2xl font-semibold mb-6 text-gray-800">Received Payments</h2>
                {isLoadingLandlordPayments ? (
                    <div className="text-center py-8">
                        <p className="text-gray-500">Loading received payments...</p>
                    </div>
                ) : landlordPayments?.length === 0 ? (
                    <div className="text-center py-8 bg-gray-50 rounded-lg">
                        <p className="text-gray-500">No received payments found</p>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {landlordPayments?.map((payment: Payment) => renderPaymentCard(payment, false))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default PaymentsPage;