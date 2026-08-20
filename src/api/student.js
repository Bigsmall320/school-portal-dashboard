import apiFetch from './apiFetch.js'

export default async function getStudent(accessToken, updateAuth) {
    const url = "http://localhost:5001/student/dashboard"
    const options = {
        method: "GET",
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    }

    return await apiFetch(url, options, updateAuth);
 }