export async function getHostels(accessToken) {
    try{
        const response = await fetch("http://localhost:5001/accommodation", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`
            },
        })

        const data = await response.json();
        if(!response.ok) throw new Error(data.message);

        return data;
    } catch(error) {
        console.error("Error fetching hostels", error)
        throw error;
    }
}

export async function bookHostels(accessToken, studentId, roomId) {
    try{
        const  response  = await fetch("http://localhost:5001/accommodation/apply", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${accessToken}`,
                "content-Type": "application/json"
            },
            body: JSON.stringify({
                studentId: studentId,
                roomId: roomId
            }),
        })

        const data = await response.json();
        if(!response.ok) {
            const error = new Error(data.message);
            error.status = response.status
            throw error;
        }

        return data;
    } catch (error) {
        console.error("Error booking hostels", error)
        throw error;
    }
} 