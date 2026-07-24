const url = "http://localhost:3000/results";

export default async function getResults(studentId){
    try{
        const response = await fetch(`${url}?studentId=${studentId}`);
        if (!response.ok) throw new Error;
        return response.json();
    } catch(error) {
        console.error('Error fetching results', error)
        throw error;
    }
}