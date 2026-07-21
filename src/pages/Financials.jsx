import PageHeader from '../components/ui/PageHeader.jsx'
import Placeholder from '../components/ui/Placeholder.jsx'
import getPayments from '../api/payments.js'
import { useEffect, useState } from 'react'
import { MdDownload } from 'react-icons/md';

export default function Financials() {
    const [payments, setPayments] = useState([]);

    useEffect(() => {
        async function fetchPayments() {
            try {
                const paymentsData = await getPayments(1);
                setPayments(paymentsData);
            } catch (error) {
                console.error('Error fetching payments:', error);
            }
        }

        fetchPayments();
    }, []);

    return (
        <>
            <div className="flex items-center justify-between">
                <PageHeader
                    title="Financials"
                    description="An overview of your financial portfolio at a glance."
                />
                <button className="mb-1 rounded-lg bg-surface px-2 py-2 hover:bg-primary-dark">
                    <MdDownload className="inline-block mr-2" />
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
                        {payments.map((payment) => (
                            <tr key={payment.id} className="border-border font-geist">
                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{payment.id}</td>
                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{payment.receipt}</td>
                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{payment.amount}</td>
                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{payment.method}</td>
                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{payment.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}