
export default async function apiFetch(url, options, updateAuth) {
    try{
        // First trial
        let response = await fetch(url, {
            method: options.method,
            headers: options?.headers,
            body: options?.body
                    ? JSON.stringify(options.body)
                    : null
        });

        let data = await response.json();

        // Unauthorised case
        if(response.status === 401) {
            // Case 1: Expired access token
            if(data?.code === "ACCESS_TOKEN_EXPIRED") {
                const authResponse = await fetch("http://localhost:5001/auth/refresh", { 
                    method: "POST", credentials: "include" 
                });

                // Redirect to login page
                if(!authResponse.ok) return window.location.href = '/';
                
                const authData = await authResponse.json();
                // console.log("Refreshing token!", authData);

                if(!authData.user || !authData.accessToken) {
                    const error = new Error("Missing user/token.");
                    console.log(error);
                    return window.location.href = "/";
                    throw error;
                }

                // Store new accessToken
                updateAuth(authData.user, authData.accessToken);

                // Retry previous request with the new accessToken
                const retryResponse = await fetch(url, {
                    method: options.method,
                    headers: options?.headers
                        ? { 
                            ...options.headers,
                            Authorization: `Bearer ${authData.accessToken}`
                        }
                        : {
                            Authorization: `Bearer ${authData.accessToken}`
                        } ,
                    body: options?.body 
                            ? JSON.stringify(options.body)
                            : null
                });

                const retryData = await retryResponse.json();

                if(!retryResponse.ok) {
                    const error = new Error(retryData.message);
                    error.status = retryResponse.status;
                    throw error;
                }

                return retryData;
            }
            
            // Case 2: user has invalid access token
            if(data?.code === "INVALID_ACCESS_TOKEN") return window.location.href = "/";
        }

        if(!response.ok) {
            const error = new Error(data.message);
            error.status = response.status;
            throw error;
        }

        return data;
    } catch(error) {
        console.log("API Controller error: ", error);
        throw error;
    }
}