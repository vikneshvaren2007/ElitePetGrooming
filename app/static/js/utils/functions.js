import { api } from './api.js';

window.add = async function add(formData, endpoint) {
    try {
        const response = await api.call(endpoint, 'POST', formData)
        return response
    } catch (error) {
        throw error
    }
}
