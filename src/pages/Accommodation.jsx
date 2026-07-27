import PageHeader from '../components/ui/PageHeader.jsx'
import Placeholder from '../components/ui/Placeholder.jsx'
import getHostels from '../api/hostels.js'
import {useState, useEffect} from 'react'

export default function Accommodation() {
    const [hostels, setHostels] = useState([]);

    useEffect(() => {
        async function fetchHostels(){
            try{
                const hostelData = await getHostels();
                console.log('Hostels', hostelData);
                setHostels(hostelData);
            } catch(error) {
                console.log("Error fetching hostel data");
            }
        }

        fetchHostels();
    }, [])

    return (
        <>
            <PageHeader
                title="Book Hostel"
                description={
                    <>
                        To book a room in a hostel, click the {" "}
                        <span className="font-semibold text-primary">'select'</span>{" "}
                        button and you will automatically be placed in one of the available spaces.
                    </>
                }
            />

            <div className="h-70 overflow-y-auto scrollbar-hide rounded-lg border border-border">
                <table className="min-w-full divide-y divide-primary border border-collapse border-solid border-border bg-surface">
                    <thead className="sticky top-0 z-100 bg-surface-2">
                        <tr className="border-border font-geist">
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hostel No.</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hostel Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Available spaces</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Select</th>
                        </tr>
                    </thead>
                    <tbody>
                        {hostels.map((hostel, index) => (
                            <tr key={hostel.id} className="border-border font-geist">
                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{hostel.hostelNo}</td>
                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{hostel.hostelName}</td>
                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{hostel.availableSpaces}</td>
                                <td className="px-6 py-1 text-sm whitespace-nowrap">
                                    <button
                                        className="rounded-xl border border-primary px-3 text-sm font-medium text-primary hover:text-primary-hover"
                                        onClick={() => alert("Feature under development")}
                                    >
                                        Select
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}