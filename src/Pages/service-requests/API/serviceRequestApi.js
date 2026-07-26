import axiosInstance from "../../../API/axiosInstance";

// GET all service requests
const getServiceRequests = async () => {
    try {
        const response = await axiosInstance.get("/services");
        return response.data;
    } catch (error) {
        console.error("Error fetching service requests:", error);
        throw error;
    }
};

// GET single service request by id
const getServiceRequestById = async (id) => {
    try {
        const response = await axiosInstance.get(`/services/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching service request ${id}:`, error);
        throw error;
    }
};

// POST create service request
const createServiceRequest = async (requestData) => {
    try {
        const response = await axiosInstance.post("/services", requestData);
        return response.data;
    } catch (error) {
        console.error("Error creating service request:", error);
        throw error;
    }
};
// PUT update service request
const updateServiceRequest = async (id, requestData) => {
    try {
        const response = await axiosInstance.put(`/services/${id}`, requestData);
        return response.data;
    } catch (error) {
        console.error("Error updating service request:", error);
        throw error;
    }
};

// DELETE service request
const deleteServiceRequest = async (id) => {
    try {
        const response = await axiosInstance.delete(`/services/${id}`);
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