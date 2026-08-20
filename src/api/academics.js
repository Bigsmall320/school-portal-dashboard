import apiFetch from './apiFetch.js';

export default async function getUnits(accessToken, updateAuth){
    const url = "http://localhost:5001/registration";
    const options = {
        method: "GET",
        headers: {
            Authorization: `Bearer ${accessToken}`
        },
    }

    return await apiFetch(url, options, updateAuth);
}