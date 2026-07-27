const url = "http://localhost:3000/hostels";

export default async function getHostels() {
    try{
        const response = await fetch(`${url}`)
        if(!response.ok) throw new Error;
        return response.json();
    } catch(error) {
        console.error("Error fetching hostels", error)
        throw error;
    }
}