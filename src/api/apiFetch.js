export default async function apiFetch(url, options) {
    try{
        const response = fetch(url, {
            method: options.method,
            headers: options?.headers,
            body: JSON.stringify(options.body)
        });

        const data = await response.json();
        if(!response.ok) {
            const error = new Error(data.message);
            error.status = response.status;
            throw error;
        }

        if(response.error === 401) {
            // Case 1: user is unauthorised to access the route
            

            // Case 2: user has invalid access token
        }
    } catch(error) {
        console.log("Controller error: ", error);
        throw error;
    }
}