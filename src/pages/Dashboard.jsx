import PageHeader from '../components/ui/PageHeader.jsx'
import Placeholder from '../components/ui/Placeholder.jsx'
import Card from '../components/ui/card.jsx'
import getStudent from '../api/student.js'
import { useEffect, useState } from 'react'
import ResultsLineChart from '../components/ui/ResultsLineChart.jsx'
import {
  MdDashboard,
  MdPerson,
  MdLibraryBooks,
  MdAssignmentTurnedIn,
  MdReportProblem,
  MdAssignment,
  MdPayment,
  MdApartment,
  MdCalendarMonth,
  MdNotifications,
  MdSettings,
  MdAnalytics,
} from "react-icons/md";


export default function Dashboard() {
  const [student, setStudent] = useState(null);
  
  useEffect(() => {
    async function fetchStudent() {
      try {
        const studentData = await getStudent(1);
        setStudent(studentData);
      } catch (error) {
        console.error('Error fetching student data:', error);
      }
    }

    fetchStudent();
  }, []);

  const resultsSummary = student?.resultsSummary?.semesterPerformance ?? [];

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="An overview of your portfolio at a glance."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-0 text-center">
        <Card className="rounded-xl border border-border border-l-4 [border-left-color:var(--color-primary)] bg-surface shadow p-4 mt-4">
          <MdAssignmentTurnedIn className="mx-auto mb-2 text-4xl text-primary" />
          <h2 className="text-lg font-serif font-light mb-2">Attempted Units</h2>
          {student && (
            <p className="font-normal text-5xl text-primary">
              {student.attemptedUnits}
            </p>
          )}
        </Card>

        <Card className="rounded-xl border border-border border-l-4 [border-left-color:var(--color-primary)] bg-surface shadow p-4 mt-4">
          <MdLibraryBooks className="mx-auto mb-2 text-4xl text-primary" />
          <h2 className="text-lg font-serif font-light mb-2">Registered Units</h2>
          {student && (
            <p className="font-normal text-5xl text-primary">
              {student.registeredUnits}
            </p>
          )}
        </Card>

        <Card className="rounded-xl border border-border border-l-4 [border-left-color:var(--color-primary)] bg-surface shadow p-4 mt-4">
          <MdReportProblem className="mx-auto mb-2 text-4xl text-primary" />
          <h2 className="text-lg font-serif font-light mb-2">Supplementary Units</h2>
          {student && (
            <p className="font-normal text-5xl text-primary">
              {student.supplementaryUnits}
            </p>
          )}
        </Card>

        <Card className="rounded-xl border-2 border-solid border-border bg-surface lg:col-span-2 p-4 mt-4">
          <div className="flex items-center gap-3 mb-4">
            <MdAnalytics className="text-4xl text-primary" />
            <h2 className="text-lg font-serif font-light">Results Summary</h2>
          </div>
          {student && (
            <ResultsLineChart data={resultsSummary} />
          )}
        </Card>

        <Card className="rounded-xl border-2 border-solid border-border bg-surface md:col-span-2 p-4 mt-4">
          <div className="flex items-center gap-3 mb-4">
            <MdPerson className="text-4xl text-primary" />
            <h2 className="text-lg font-serif font-light">Biodata</h2>
          </div>
          {student && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <p className="text-gray-600 font-medium">
                Admission Number: {student.admissionNumber}
              </p>
              <p className="text-gray-600 font-medium">
                Name: {student.name}
              </p>
              <p className="text-gray-600 font-medium">
                Email: {student.email}
              </p>
              <p className="text-gray-600 font-medium">
                Phone: {student.phone}
              </p>
              <p className="text-gray-600 font-medium">
                Gender: {student.gender}
              </p>
              <p className="text-gray-600 font-medium">
                Date of Birth: {student.dob}
              </p>
              <p className="text-gray-600 font-medium">
                National ID: {student.nationalId}
              </p>
              <p className="text-gray-600 font-medium">
                Address: {student.address}
              </p>
              <p className="text-gray-600 font-medium">
                Course: {student.course}
              </p>
              <p className="text-gray-600 font-medium">
                Year: {student.year}
              </p>
              <p className="text-gray-600 font-medium">
                Semester: {student.semester}
              </p>
            </div>
          )}
          {/* TODO: Add a button to edit biodata and a modal to update the biodata. The modal should have a form with input fields for each biodata field and a submit button to save the changes. The form should validate the input fields and display error messages for invalid inputs. The modal should also have a cancel button to close the modal without saving changes. */}
        </Card>
      </div>
    </>
  )
}
