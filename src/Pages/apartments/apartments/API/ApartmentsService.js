import axiosInstance from "../../../../API/axiosInstance";

// GET - soo qaad dhammaan apartments-ka
const GetApartments = async () => {
    try {
        const response = await axiosInstance.get("/apartments");

        console.log("Fetched apartments:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error fetching apartments:", error);
        throw error;
    }
};

// GET - soo qaad hal apartment (id ahaan)
const GetApartmentById = async (id) => {
    try {
        const response = await axiosInstance.get(`/apartments/${id}`);

        console.log("Fetched apartment:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error fetching apartment:", error);
        throw error;
    }
};

// POST - abuur apartment cusub
// apartmentData: { unit, floorId, type, status, rent }
const CreateApartment = async (apartmentData) => {
    try {
        const response = await axiosInstance.post("/apartments", apartmentData);

        console.log("Created apartment:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error creating apartment:", error);
        throw error;
    }
};

// PUT - update apartment jira (id ahaan)
const UpdateApartment = async (id, apartmentData) => {
    try {
        const response = await axiosInstance.put(`/apartments/${id}`, apartmentData);

        console.log("Updated apartment:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error updating apartment:", error);
        throw error;
    }
};

// DELETE - tirtir apartment (id ahaan)
const DeleteApartment = async (id) => {
    try {
        const response = await axiosInstance.delete(`/apartments/${id}`);

        console.log("Deleted apartment with id:", id);
        return response.data;
    } catch (error) {
        console.error("Error deleting apartment:", error);
        throw error;
    }
};

export {
    GetApartments,
    GetApartmentById,
    CreateApartment,
    UpdateApartment,
    DeleteApartment,
};