export default function Biodata({ student }) {
    return (
        <div className="grid grid-cols-1 gap-4 text-left">
            <p className="text-muted font-light"><strong>Name:</strong> {student?.first_name} {student?.last_name}</p>
            <p className="text-muted font-light"><strong>Admission Number:</strong> {student?.admission_number}</p>
            <p className="text-muted font-light"><strong>Email:</strong> {student?.email}</p>
            <p className="text-muted font-light"><strong>Phone:</strong> {student?.phone}</p>
            <p className="text-muted font-light"><strong>Gender:</strong> {student?.gender}</p>
            <p className="text-muted font-light"><strong>Year:</strong> {student?.year_of_study}</p>
            {/* TODO: Add a button to edit biodata and a modal to update the biodata. The modal should have a form with input fields for each biodata field and a submit button to save the changes. The form should validate the input fields and display error messages for invalid inputs. The modal should also have a cancel button to close the modal without saving changes. */}
        </div>
    );
}