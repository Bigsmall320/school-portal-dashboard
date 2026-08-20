import apiFetch from './apiFetch'

export async function registerUnit(accessToken, updateAuth, offeringId, unitCategory) {
    const url = "http://localhost:5001/registration/register-unit";
    const options = {
        method: "POST",
        headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
        },
        body: {
            offeringId: offeringId,
            unitCategory: unitCategory
        }
    }

    return await apiFetch(url, options, updateAuth);

    // try {
    //     const response = await fetch("http://localhost:5001/registration/register-unit", {
    //         method: "POST",
    //         headers: {
    //             Authorization: `Bearer ${accessToken}`,
    //             "Content-Type": "application/json",
    //         },
    //         body: JSON.stringify({
    //             offeringId: offeringId,
    //             unitCategory: unitCategory
    //         }),
    //     });

    //     if (!response.ok) {
    //         throw new Error("Failed to register unit.");
    //     }

    //     const updatedRegistration = await response.json();
    //     // console.log("Confirm: ", updatedRegistration);
    //     return updatedRegistration;
    // } catch (error) {
    //     console.error("Error updating registration:", error);
    //     throw error;
    // }
}

export async function dropUnit(accessToken, updateAuth, offeringId) {
    const url = `http://localhost:5001/registration/register-unit/${offeringId}`;
    const options = {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${accessToken}`,
        }
    }

    return await apiFetch(url, options, updateAuth);
}