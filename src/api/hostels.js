import apiFetch from './apiFetch.js'

export async function getHostels(accessToken, updateAuth) {
    const url = "http://localhost:5001/accommodation";
    const options = {
        method: "GET",
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    }

    return await apiFetch(url, options, updateAuth);
}

export async function bookHostels(accessToken, updateAuth, studentId, roomId) {
    const url = "http://localhost:5001/accommodation/apply";
    const options = {
        method: "POST",
        headers: {
            Authorization: `Bearer ${accessToken}`,
            "content-Type": "application/json"
        },
        body: {
            studentId: studentId,
            roomId: roomId
        }
    }

    return await apiFetch(url, options, updateAuth);
} 