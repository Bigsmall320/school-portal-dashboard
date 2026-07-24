 const URL = 'http://localhost:3000/students';

 export default async function getStudent(id) {
    try {
         const response = await fetch(`${URL}/${id}`);
         if (!response.ok) {
             throw new Error('Failed to fetch student');
         }
         return await response.json();
    } catch (error) {
        console.error('Error fetching student:', error);
        throw error;
    }
 }