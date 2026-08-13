const url = "http://localhost:5001/registration"

export default async function getUnits(accessToken){
    try{
        const response = await fetch("http://localhost:5001/registration", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`
            },
        });

        if (!response.ok){
            throw new Error('failed to get units');
        }

        return await response.json();
    } catch(error) {
        console.log('Error fetching units', error)
        throw error;
    }
}