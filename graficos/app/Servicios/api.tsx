import axios from "axios";

const API_URL = 'http://localhost:5000';

export const getAvgValueCurrency = async () => {
    const response = await axios.get(`${API_URL}/avg-value-currency`);
    return response.data.data;
}

export const getAvgCountByLineCode = async () => {
    const response = await axios.get(`${API_URL}/avg-count-by-line-code`);
    return response.data.data;
}

export const getCountByValueCurrency = async () => {
    const response = await axios.get(`${API_URL}/count-by-value-currency`);
    return response.data.data;
}

