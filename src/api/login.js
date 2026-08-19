export default async function login(email, password) {
    try{
        const response = await fetch("http://localhost:5001/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({
                email: email,
                password: password,
            }),
        });

        const data = await response.json();
        if(!response.ok) throw new Error(data.message || "Invalid number or password.");

        return data;
    } catch(error) {
        console.log("Failed to login: ", error);
        throw error;
    }
}