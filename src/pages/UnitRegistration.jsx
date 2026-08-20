import PageHeader from '../components/ui/PageHeader.jsx'
import { useState, useEffect } from 'react'
import { useAuth } from '../components/context/AuthContext.jsx'
import getUnits from '../api/academics.js'
import usePagination from '../hooks/usePagination.jsx'
import Pagination from '../components/ui/Pagination.jsx'
import { registerUnit, dropUnit } from '../api/registrationUpdate.js'

export default function UnitRegistration() {
    const [selectedOption, setSelectedOption] = useState("");
    const [units, setUnits] = useState([]);
    const [filteredUnits, setFilteredUnits] = useState([]);
    const [openTable, setOpenTable] = useState(false);
    const { accessToken, updateAuth } = useAuth();
    const [unitCategory, setUnitCategory] = useState("");

    useEffect(() => {
        async function fetchUnits(){
            try {
                const unitsData = await getUnits(accessToken, updateAuth);
                // console.log("Units: ", unitsData);
                setUnits(unitsData.data);
            } catch(error) {
                console.error('Error fetching units', error);
            }
        }

        fetchUnits();
    }, [accessToken])
    
    const {
        currentPage,
        setCurrentPage,
        totalPages,
        startIndex,
        endIndex,
        currentRecords,
        totalRecords,
        recordsPerPage
    } = usePagination(filteredUnits, 10);

    return (
        <>
            <PageHeader
                title="Unit Registration"
                description={
                    <>
                        To register for units, choose{" "}
                        <span className="font-semibold text-primary">
                            Registration Type
                        </span>{" "}
                        then click the{" "}
                        <span className="font-semibold text-primary">
                            Get unit(s)/academics/unit-registration
                        </span>{" "}
                        button.
                    </>
                }
            />

            <h2 className="mb-2">Registration Type:</h2>
            <div className="flex gap-20">
                <div>
                    <select
                        value={selectedOption}
                        onChange={(e) => setSelectedOption(e.target.value)}
                        className="block rounded-sm border border-border outline outline-primary-hover outline-offset-2 p-1 min-w-1/4 text-sm text-muted bg-surface"
                    >
                        <option value="">—Registration Type—</option>
                        <option value="course">Course Registration</option>
                        <option value="supplementary">Supplementary</option>
                        <option value="retake">Retake</option>
                    </select>

                    <button 
                        type="button"
                        className="mt-2 rounded-lg bg-primary px-4 py-2 hover:bg-primary-soft"
                        onClick={() => {
                            if(!selectedOption) return;

                            if(selectedOption === "course") {
                                setFilteredUnits(units.courseUnits);
                                setUnitCategory("course");
                            } else if(selectedOption === "supplementary") {
                                setFilteredUnits(units.supplementaryUnits);
                                setUnitCategory("supplementary");
                            } else if(selectedOption === "retake"){
                                setFilteredUnits(units.retakeUnits);
                                setUnitCategory("retake");
                            }

                            openTable ? setOpenTable(false) : setOpenTable(true)
                        }}
                    >
                        Get Units
                    </button>
                </div>

                {openTable && (
                    <div>
                        <div className="h-70 overflow-y-auto scrollbar-hide rounded-lg border border-border"> 
                            <table className="min-w-full divide-y divide-primary border border-collapse border-solid border-border bg-surface">
                                <thead className="sticky top-0 z-100 bg-surface-2">
                                    <tr className="border-border font-geist">
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Select</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {currentRecords.map((unit, index) => (
                                        <tr key={unit.unit_id} className="border-border font-geist">
                                            <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{startIndex + index + 1}</td>
                                            <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{unit.unit_code}</td>
                                            <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{unit.unit_name}</td>
                                            <td className="px-6 py-1 text-sm text-bg whitespace-nowrap">
                                                <button
                                                    type="button"
                                                    className={`rounded-xl border px-3 text-sm font-medium transition-colors
                                                        ${
                                                            unit.registration_status === 'REGISTERED'
                                                                ? "border-amber-500 text-amber-600 hover:border-amber-600 hover:text-amber-700"
                                                                : "border-green-500 text-green-600 hover:border-green-600 hover:text-green-700"
                                                        }`}
                                                    onClick={async (e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();

                                                        const isRegistered = unit.registration_status === 'REGISTERED';

                                                        if(isRegistered) {
                                                            const result = confirm("Are you sure you want to drop this unit?");
                                                            if(result) {
                                                                await dropUnit(accessToken, updateAuth, unit.offering_id);
                                                                alert("Unit dropped successfully.");
                                                            } else {
                                                                alert("Unit retained successfully.");
                                                            }
                                                        } else {
                                                            await registerUnit(accessToken, updateAuth, unit.offering_id, unitCategory);
                                                            alert("Unit registered successfully");
                                                        }

                                                        setFilteredUnits(prev => 
                                                            prev.map(u => 
                                                                u.offering_id === unit.offering_id
                                                                    ? {
                                                                        ...u,
                                                                        registration_status: isRegistered
                                                                            ? 'DROPPED'
                                                                            : 'REGISTERED'
                                                                     }
                                                                    : u
                                                            )
                                                        );
                                                    }}
                                                >
                                                    {unit.registration_status === 'REGISTERED' ? "Drop" : "Take"}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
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