const url = "http://localhost:3000/payments";

export default async function getPayments(studentId) {
    try {
        const response = await fetch(`${url}?studentId=${studentId}`);
        if (!response.ok) {
            throw new Error('Failed to fetch payments');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching payments:', error);
        throw error;
    }
}
