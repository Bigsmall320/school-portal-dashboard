import PageHeader from '../components/ui/PageHeader.jsx'
import Card from '../components/ui/card.jsx'
import getStudent from '../api/student.js'
import getResults from '../api/results.js'
import { useAuth } from '../components/context/AuthContext.jsx';
import { useEffect, useState } from 'react'
import ResultsLineChart from '../components/ui/ResultsLineChart.jsx'
import Biodata from '../components/ui/Biodata.jsx'
import {
  MdPerson,
  MdLibraryBooks,
  MdAssignmentTurnedIn,
  MdReportProblem,
  MdAnalytics
} from "react-icons/md";


export default function Dashboard() {
  const [student, setStudent] = useState(null);
  const [ resultsSummary, setResultsSummary ] = useState([]);
  const { accessToken, updateAuth } = useAuth();
  
  useEffect(() => {
    async function fetchStudent() {
      try {
        const studentData = await getStudent(accessToken, updateAuth);
        // console.log("Student: ", studentData);
        setStudent(studentData.data);
      } catch (error) {
        console.error('Error fetching student data:', error);
      }
    }

    fetchStudent();
  }, [accessToken]);

  useEffect(() => {
      async function fetchResults(){
          try{
              const resultsData = await getResults(student.studentProfile.student_id, accessToken, updateAuth);
              // console.log("Results: ", resultsData);
              setResultsSummary(resultsData.data.GPA);
          } catch(error){
              console.log('Error fetching results', error);
          }
      }

      if(student) {
          fetchResults();
      }
  }, [student, accessToken])


  const summary = Object.entries(resultsSummary).map(([key, value]) => {
    return {semester: key, gpa: value}
  });

  // console.log("Result Summary: ", summary);

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="An overview of your portfolio at a glance."
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-0 text-center">
        <Card className="rounded-xl border border-border border-l-4 [border-left-color:var(--color-primary)] bg-surface shadow p-4 mt-4">
          <div className="flex justify-evenly gap-3 mb-4">
            <MdAssignmentTurnedIn className="text-4xl text-primary" />
            <h2 className="text-base font-geist font-extralight">Attempted Units</h2>
          </div>
          {student && (
            <p className="font-normal text-4xl text-primary">
              {student.failedUnits.length + student.passedUnits.length}
            </p>
          )}
        </Card>

        <Card className="rounded-xl border border-border border-l-4 [border-left-color:var(--color-primary)] bg-surface shadow p-4 mt-4">
          <div className="flex justify-evenly gap-3 mb-4">
            <MdLibraryBooks className="text-4xl text-primary" />
            <h2 className="text-base font-geist font-extralight">Registered Units</h2>
          </div>
          
          {student && (
            <p className="font-normal text-4xl text-primary">
              {student.activeUnits.length}
            </p>
          )}
        </Card>

        <Card className="rounded-xl border border-border border-l-4 [border-left-color:var(--color-primary)] bg-surface shadow p-4 mt-4">
          <div className="flex justify-evenly gap-3 mb-4">
            <MdReportProblem className="text-4xl text-primary" />
            <h2 className="text-base font-geist font-extralight">Supplementary Units</h2>
          </div>
          {student && (
            <p className="font-normal text-4xl text-primary">
              {student.failedUnits.length}
            </p>
          )}
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-0 text-center">   
        <Card className="rounded-xl border-2 border-solid border-border bg-surface p-4 mt-4">
          <div className="flex items-center gap-3 mb-4">
            <MdAnalytics className="text-4xl text-primary" />
            <h2 className="text-lg font-geist font-light">Results Summary</h2>
          </div>
          {student && (
            <ResultsLineChart data={summary} />
          )}
        </Card>

        <Card className="rounded-xl border-2 border-solid border-border bg-surface p-4 mt-4">
          <div className="flex items-center gap-3 mb-4">
            <MdPerson className="text-4xl text-primary" />
            <h2 className="text-lg font-geist font-light">Biodata</h2>
          </div>
          {student && (
            <Biodata student={student.studentProfile} />
          )}
        </Card>
      </div>
    </>
  )
}
