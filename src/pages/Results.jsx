import PageHeader from '../components/ui/PageHeader.jsx'
import getStudent from '../api/student.js'
import getResults from '../api/results.js'
import { useState, useEffect } from 'react'
import { useAuth } from '../components/context/AuthContext.jsx'
import exportPDF from '../utils/exportPDF.JS'
import { MdDownload } from 'react-icons/md';

export default function Results() {
    const [student, setStudent] = useState(null);
    const [results, setResults] = useState([]);
    const [filteredResults, setFilteredResults] = useState([]);
    const [selectedOption, setSelectedOption] = useState("");
    const [openTable, setOpenTable] = useState(false);
    const { accessToken } = useAuth();

    const headers = [
        "Code",
        "Name",
        "Marks",
        "Grade"
    ]
    const fields = [
        "unitCode",
        "unitName",
        "marks",
        "grade"
    ]

    useEffect(() => {
        async function fetchStudent(){
            try{
                const studentData = await getStudent(accessToken);
                // console.log("Student: ", studentData);
                setStudent(studentData.data);

            } catch(error) {
                console.log('Error fetching student', error)
            }
        }

        fetchStudent();
    }, [accessToken])

    useEffect(() => {
        async function fetchResults(){
            try{
                const studentId = student.studentProfile.student_id;
                console.log("Id: ", studentId);
                const resultsData = await getResults(studentId, accessToken);
                // console.log("Results: ", resultsData);
                setResults(resultsData.data);
            } catch(error){
                console.log('Error fetching results', error);
            }
        }

        if(student) {
            fetchResults();
        }
    }, [student, accessToken])

    // console.log("Result:", results);
    const semesterNames = Object.keys(results?.semestersResults ?? {});
    // console.log("Semester", semesterNames);

    return (
        <>
            <PageHeader
                title="Results"
                description={
                    <>
                        To view your results{" "}
                        <span className="font-semibold text-primary">
                            select
                        </span>{" "}
                        the specific semester.
                    </>
                }
            />

            <h2 className="mb-2">View Results:</h2>
            <div className="flex gap-20">
                <div>
                    <select
                        className="block rounded-sm border border-border outline outline-primary-hover outline-offset-2 p-1 min-w-1/4 text-sm text-muted bg-surface"
                        value={selectedOption}
                        onChange={(e) => setSelectedOption(e.target.value)}
                    > 
                        <option value="">—Select Semester—</option>
                        {student && (
                            semesterNames.map((item, index) => (
                                <option key={index} value={item.toLowerCase()}>{item}</option>
                            ))
                        )}                    
                    </select>

                    <button 
                        type="button"
                        className="mt-2 rounded-lg bg-primary px-4 py-2 hover:bg-primary-soft"
                        onClick={(e) => {
                            if (!selectedOption) return;

                            // General implementation since data is not well normalised and structured
                            if(selectedOption){
                                // Filter results
                                Object.entries(results?.semestersResults).forEach(([semester, result]) => {
                                    if(semester.toLowerCase() === selectedOption) {
                                        setFilteredResults(result);
                                    }
                                });
                            }

                            openTable ? setOpenTable(false) : setOpenTable(true);
                        }}
                    >
                        Get Results
                    </button>
                </div>

                
                    {openTable && (
                        <div className="flex flex-col">
                            <button 
                                className="mb-1 max-w-1/4 rounded-lg bg-surface px-2 py-2 hover:bg-surface-2 text-muted"
                                onClick={() => 
                                    exportPDF(
                                        filteredResults,
                                        headers,
                                        fields,
                                        "results.pdf"
                                    )
                                }
                            >
                                <MdDownload className="inline-block mr-2 text-base" />
                                Export PDF
                            </button>

                            <div className="h-70 overflow-y-auto scrollbar-hide rounded-lg border border-border">
                                <table className="min-w-full divide-y divide-primary border border-collapse border-solid border-border bg-surface">
                                    <thead className="sticky top-0 z-100 bg-surface-2">
                                        <tr className="border-border font-geist">
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Marks</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredResults.map((result, index) => (
                                            <tr key={index} className="border-border font-geist">
                                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{result.unit_code}</td>
                                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{result.unit_name}</td>
                                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{result.result_marks}</td>
                                                <td className="px-6 py-1 text-sm text-muted whitespace-nowrap">{result.result_grade}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
            </div>
        </>
    )
}