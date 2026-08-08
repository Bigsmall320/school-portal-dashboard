const url = "http://localhost:5001/results/";

export default async function getResults(studentId, accessToken){
    try{
        const response = await fetch(`http://localhost:5001/results/${studentId}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });

        if (!response.ok) throw new Error;
        const data = await response.json();
        // console.log("Data: ",data);
        return data;

    } catch(error) {
        console.error('Error fetching results', error)
        throw error;
    }
}