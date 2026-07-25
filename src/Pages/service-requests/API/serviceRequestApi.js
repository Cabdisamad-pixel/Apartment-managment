import axios from "axios";

const BASE_URL = "http://localhost:8080/api/services";

// GET all service requests
const getServiceRequests = async () => {
    try {
        const response = await axios.get(BASE_URL);
        return response.data;
    } catch (error) {
        console.error("Error fetching service requests:", error);
        throw error;
    }
};

// GET single service request by id
const getServiceRequestById = async (id) => {
    try {
        const response = await axios.get(`${BASE_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching service request ${id}:`, error);
        throw error;
    }
};

// POST create service request
const createServiceRequest = async (requestData) => {
    try {
        const response = await axios.post(BASE_URL, requestData);
        return response.data;
    } catch (error) {
        console.error("Error creating service request:", error);
        throw error;
    }
};
// PUT update service request
const updateServiceRequest = async (id, requestData) => {
    try {
        const response = await axios.put(`${BASE_URL}/${id}`, requestData);
        return response.data;
    } catch (error) {
        console.error("Error updating service request:", error);
        throw error;
    }
};

// DELETE service request
const deleteServiceRequest = async (id) => {
    try {
        const response = await axios.delete(`${BASE_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error deleting service request ${id}:`, error);
        throw error;
    }
};

export {
    getServiceRequests,
    getServiceRequestById,
    createServiceRequest,
    updateServiceRequest,
    deleteServiceRequest,
};
