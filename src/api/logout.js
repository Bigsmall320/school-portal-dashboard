export default async function logout() {
    try{
        const response = await fetch("http://localhost:5001/auth/logout", {
            method: "POST",
            credentials: "include"
        })

        if(!response.ok) {
            const error = new Error("Unable to logout.");
            error.status = response.status;
            throw error;
        }

        return await response.json();
    } catch(error) {
        console.log("Logout: ", error);
        throw error;
    }
}