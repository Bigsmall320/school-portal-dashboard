const url = "http://localhost:3000/registrations"

export default async function getUnits(studentId){
    try{
        const response = await fetch(`${url}?studentId=${studentId}`);
        if (!response.ok){
            throw new Error('failed to get units');
        }
        return await response.json();
    } catch(error) {
        console.log('Error fetching payments', error)
        throw error;
    }
}