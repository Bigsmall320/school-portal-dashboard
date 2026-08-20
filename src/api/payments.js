import apiFetch from './apiFetch'

export default async function getPayments(accessToken, updateAuth) {
    const url = "http://localhost:5001/finance";
    const options = {
        method: "GET",
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    }

    return await apiFetch(url, options, updateAuth);
}
