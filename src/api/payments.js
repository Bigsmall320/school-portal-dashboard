export default async function getPayments(accessToken) {
    try {
        const response = await fetch("http://localhost:5001/finance", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch payments');
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error fetching payments:', error);
        throw error;
    }
}
