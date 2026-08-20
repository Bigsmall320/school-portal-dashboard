import apiFetch from './apiFetch'
export default async function getResults(studentId, accessToken, updateAuth){
    const url = `http://localhost:5001/results/${studentId}`;
    const options = {
        method: "GET",
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    }

    return await apiFetch(url, options, updateAuth);
}