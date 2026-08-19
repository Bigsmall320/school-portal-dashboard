import PageHeader from '../components/ui/PageHeader.jsx'
import Placeholder from '../components/ui/Placeholder.jsx'
import usePagination from '../hooks/usePagination.jsx'
import Pagination from '../components/ui/Pagination.jsx'
import { getHostels, bookHostels } from '../api/hostels.js'
import {useState, useEffect} from 'react'
import { useAuth } from '../components/context/AuthContext.jsx'

export default function Accommodation() {
    const [accommodation, setAccommodation] = useState([]);
    const [hostels, setHostels] = useState([]);
    const [vacancy, setVacancy] = useState([]);
    const [filteredVacancy, setFilteredVacancy] = useState([]);
    const [modal, setModal] = useState([]);
    const [selectedOption, setSelectedOption] = useState("");
    const [openTable, setOpenTable] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const { user, accessToken } = useAuth();
 
    useEffect(() => {
        async function fetchHostels(){
            try{
                const hostelData = await getHostels(accessToken);
                // console.log('Accommodation: ', hostelData);
                setAccommodation(hostelData.data);
                setHostels(hostelData.data.hostels);
                setVacancy(hostelData.data.rooms);
            } catch(error) {
                console.log("Error fetching hostel data");
            }
        }

        fetchHostels();
    }, [accessToken]);

    // console.log("User: ", user);
    // console.log("Modal: ", modal);

    const {
        currentPage,
        setCurrentPage,
        totalPages,
        startIndex,
        endIndex,
        currentRecords,
        totalRecords,
        recordsPerPage
    } = usePagination(filteredVacancy, 10);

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

            <h2 className="mb-2">Book Hostel:</h2>
            <div className="flex gap-20">
                <div>
                    <select
                        value={selectedOption}
                        onChange={(e) => setSelectedOption(e.target.value)}
                        className="block rounded-sm border border-border outline outline-primary-hover outline-offset-2 p-1 min-w-1/4 text-sm text-muted bg-surface"
                    >
                        <option value="">—Select Hostel—</option>
                        {hostels && (
                            hostels.map(hostel => (
                                <option key={hostel.hostel_id} value={hostel.hostel_name.toLowerCase()}>{hostel.hostel_name}</option>
                            ))
                        )}
                    </select>

                    <button 
                        type="button"
                        className="mt-2 rounded-lg bg-primary px-4 py-2 hover:bg-primary-soft"
                        onClick={() => {
                            if(!selectedOption) return;

                            if(selectedOption) {
                                // Filter results
                                setFilteredVacancy(
                                    vacancy.filter(vacantRoom => vacantRoom.hostel_name.toLowerCase() === selectedOption)
                                );
                            }

                            openTable ? setOpenTable(false) : setOpenTable(true)
                        }}
                    >
                        Get Hostels
                    </button>
                </div>
            

                {openTable && (
                    <div>
                        <div className="h-70 overflow-y-auto scrollbar-hide rounded-lg border border-border">
                            <table className="min-w-full divide-y divide-primary border border-collapse border-solid border-border bg-surface">
                                <thead className="sticky top-0 z-100 bg-surface-2">
                                    <tr className="border-border font-geist">
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hostel Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room Number</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Available spaces</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Select</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {currentRecords.map((hostel, index) => (
                                        <tr key={index} className="border-border font-geist">
                                            <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{hostel.hostel_name}</td>
                                            <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{hostel.room_number}</td>
                                            <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{hostel.available_spaces}</td>
                                            <td className="px-6 py-1 text-sm whitespace-nowrap">
                                                <button
                                                    className="rounded-xl border px-3 text-sm font-medium border-green-600 text-green-700 hover:border-green-700 hover:text-green-800"
                                                    onClick={() => {
                                                        setShowModal(prev => !prev);
                                                        setModal(hostel);
                                                    }}
                                                >
                                                    Select
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {showModal && (
                            <div className="fixed z-1000 inset-0 bg-surface-2 flex items-center justify-center">
                                <div className="modal bg-surface rounded-xl p-10 text-3xl text-muted">
                                    <p>Hostel Name: {modal.hostel_name}</p>
                                    <p>Location: {modal.hostel_location}</p>
                                    <p>Room Floor: {modal.room_floor}</p>
                                    <p>Room Number: {modal.room_number}</p>

                                    <div className="flex justify-around mt-4">
                                        <button 
                                            type="button" 
                                            className="rounded-xl border px-3 text-2xl border-amber-500 text-amber-600 hover:border-amber-600 hover:text-amber-700"
                                            onClick={() => {
                                                setShowModal(prev => !prev);
                                                setModal([]);
                                            }}
                                        >
                                            Cancel
                                        </button>
                                        <button 
                                            type="button" 
                                            className="rounded-xl border px-3 text-2xl border-green-600 text-green-700 hover:border-green-700 hover:text-green-800"
                                            onClick={ async(e) => {
                                                if(confirm("Confirm room booking?")) {
                                                    try{
                                                        await bookHostels(accessToken, user.id, modal.room_id)
                                                        alert("Accommodation booked successfully.") 
                                                    } catch(error) {
                                                        if(error.status === 409) {
                                                            alert(error.message);
                                                        } else {
                                                            alert("Something went wrong while booking accommodation.");
                                                        }
                                                    }
                                                } else {
                                                    alert("Room not booked");
                                                }

                                                setShowModal(prev => !prev);
                                                setModal([]);
                                            }}
                                        >
                                            Book Room
                                        </button>
                                    </div>
                                    
                                </div>
                            </div>
                        )}
                        
                        <Pagination
                            currentPage={currentPage}
                            startIndex={startIndex}
                            endIndex={endIndex}
                            totalRecords={totalRecords}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                        />
                    </div>
                )}
            </div>
        </>
    )
}