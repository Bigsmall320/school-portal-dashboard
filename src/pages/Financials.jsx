import PageHeader from '../components/ui/PageHeader.jsx'
import Placeholder from '../components/ui/Placeholder.jsx'
import getPayments from '../api/payments.js'
import { useAuth } from '../components/context/AuthContext.jsx'
import { useEffect, useState } from 'react'
import { MdDownload } from 'react-icons/md';
import usePagination from '../hooks/usePagination.jsx'
import Pagination from '../components/ui/Pagination.jsx'
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import exportCSV from "../utils/exportCSV.js"

export default function Financials() {
    const [payments, setPayments] = useState([]);
    const { accessToken, updateAuth } = useAuth();

    const headers = [
        "Receipt",
        "Date",
        "Method",
        "Amount"
    ]
    const fields = [
        "receipt_number",
        "payment_date",
        "payment_method",
        "payment_amount"
    ]

    const {
        currentPage,
        setCurrentPage,
        totalPages,
        startIndex,
        endIndex,
        currentRecords,
        totalRecords,
        recordsPerPage
    } = usePagination(payments, 20);

    useEffect(() => {
        async function fetchPayments() {
            try {
                const paymentsData = await getPayments(accessToken, updateAuth);
                // console.log("Payments: ",paymentsData);
                setPayments(paymentsData.data.paymentHistory);
            } catch (error) {
                console.error('Error fetching payments:', error);
            }
        }

        fetchPayments();
    }, [accessToken]);

    return (
        <>
            <div className="flex items-center justify-between">
                <PageHeader
                    title="Financials"
                    description="An overview of your financial portfolio at a glance."
                />
                <button 
                    className="mb-1 rounded-lg bg-surface px-2 py-2 hover:bg-surface-2 text-muted"
                    onClick={() => 
                        exportCSV(
                            currentRecords,
                            headers,
                            fields,
                            "payments.csv"
                        )
                    }
                >
                    <MdDownload className="inline-block mr-2 text-base" />
                    Export csv
                </button>
            </div>

            <div className="h-96 overflow-y-auto rounded-lg border border-border">
                <table className="min-w-full divide-y divide-primary border border-collapse border-solid border-border bg-surface">
                    <thead className="sticky top-0 z-100 bg-surface-2">
                        <tr className="border-border">
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No.</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Receipt</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Method</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        </tr>
                    </thead>
                    <tbody className="surface divide-y surface-2">
                        {currentRecords.map((payment, index) => (
                            <tr key={payment.payment_id} className="border-border font-geist">
                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{index + 1}</td>
                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{payment.receipt_number}</td>
                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{new Intl.NumberFormat("en-Ke").format(payment.payment_amount)}</td>
                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{payment.payment_method}</td>
                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{payment.payment_date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {/* TODO: add stats fields in cards */}

            <Pagination
                currentPage={currentPage}
                startIndex={startIndex}
                endIndex={endIndex}
                totalRecords={totalRecords}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
        </>
    )
}