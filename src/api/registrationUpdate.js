export async function registerUnit(accessToken, offeringId, unitCategory) {
    try {
        const response = await fetch("http://localhost:5001/registration/register-unit", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                offeringId: offeringId,
                unitCategory: unitCategory
            }),
        });

        if (!response.ok) {
            throw new Error("Failed to register unit.");
        }

        const updatedRegistration = await response.json();
        console.log("Confirm: ", updatedRegistration);
        return updatedRegistration;
    } catch (error) {
        console.error("Error updating registration:", error);
        throw error;
    }
}

export async function dropUnit(accessToken, offeringId) {
    try{
        const response = await fetch(`http://localhost:5001/registration/register-unit/${offeringId}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${accessToken}`,
            }
        });

        if(!response.ok) {
            throw new Error("Failed to drop unit.");
        }

        const confirm = await response.json();
        console.log("Confirm: ", confirm)

        return confirm;
    } catch(error) {
        console.error("Error updating Registration:", error);
        throw error;
    }
}