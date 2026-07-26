import axiosInstance from "../../../API/axiosInstance";

/**
 * Muhiim: Backend-ka field-ka "contact" waa string keliya
 * (ma jiro email iyo phone oo kala go'an — waa isku column).
 * Marka front-end-ku user-ka ka qaadanaayo (input type="email" ama qoraal ahaan),
 * waxaa loo diraa exactly sida uu backend-ku filayo: { contact: "..." }
 */

// GET all residents
const getResidents = async () => {
    try {
        const response = await axiosInstance.get("/residents");
        return response.data;
    } catch (error) {
        console.error("Error fetching residents:", error);
        throw error;
    }
};

// GET single resident by id
const getResidentById = async (id) => {
    try {
        const response = await axiosInstance.get(`/residents/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching resident ${id}:`, error);
        throw error;
    }
};

// POST create resident
const createResident = async (residentData) => {
    try {
        const payload = {
            name: residentData.name,
            contact: residentData.contact, // string keliya, sida backend rabo
            unitId: Number(residentData.unitId),
            moveInDate: residentData.moveInDate,
            status: residentData.status,
        };

        const response = await axiosInstance.post("/residents", payload);
        return response.data;
    } catch (error) {
        console.error("Error creating resident:", error);
        throw error;
    }
};

// PUT update resident
const updateResident = async (id, residentData) => {
    try {
        const payload = {
            name: residentData.name,
            contact: residentData.contact,
            unitId: Number(residentData.unitId),
            moveInDate: residentData.moveInDate,
            status: residentData.status,
        };

        const response = await axiosInstance.put(`/residents/${id}`, payload);
        return response.data;
    } catch (error) {
        console.error(`Error updating resident ${id}:`, error);
        throw error;
    }
};

// DELETE resident
const deleteResident = async (id) => {
    try {
        const response = await axiosInstance.delete(`/residents/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error deleting resident ${id}:`, error);
        throw error;
    }
};

export {
    getResidents,
    getResidentById,
    createResident,
    updateResident,
    deleteResident,
};