export default async function getStudent(accessToken) {
    try {
        const response = await fetch("http://localhost:5001/student/dashboard", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch student');
        }

        const data = await response.json();

        return data;
    } catch (error) {
        console.error('Error fetching student:', error);
        throw error;
    }
 }