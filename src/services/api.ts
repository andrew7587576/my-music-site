import axios from 'axios';

const API_BASE_URL = 'https://api.example.com'; // Replace with actual API URL

export const fetchTracks = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/tracks`);
        return response.data;
    } catch (error) {
        console.error('Error fetching tracks:', error);
        throw error;
    }
};

export const fetchTrackById = async (id) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/tracks/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching track with id ${id}:`, error);
        throw error;
    }
};