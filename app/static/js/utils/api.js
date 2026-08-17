// Centralized API call function
async function apiCall(endpoint, method = 'GET', body = null, headers = {}) {
    const options = {
        method,
        headers: {
            ...headers,
        },
    };

    // Only set Content-Type for JSON requests
    if (body && !(body instanceof FormData)) {
        options.headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(body);
    } else if (body) {
        options.body = body; // Keep FormData as is
    }

    try {
        const response = await fetch(endpoint, options);

        // Handle non-JSON responses safely
        const contentType = response.headers.get('content-type');
        let responseData;
        if (contentType && contentType.includes('application/json')) {
            responseData = await response.json();
        } else {
            responseData = await response.text(); // Fallback for non-JSON responses
        }

        if (!response.ok) {
            const errorMessage = responseData.error || responseData.message || 'An unknown error occurred';
            throw new Error(errorMessage);
        }

        return responseData;
    } catch (error) {
        throw error;
    }
}

export const api = {
    call: apiCall
};
