const url = "http://localhost:3000/registrations";

export default async function patchRegistration(unitId, taken) {
    try {
        const response = await fetch(`${url}/${unitId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                taken,
            }),
        });

        if (!response.ok) {
            throw new Error("Failed to update registration");
        }

        const updatedRegistration = await response.json();
        return updatedRegistration;
    } catch (error) {
        console.error("Error updating registration:", error);
        throw error;
    }
}